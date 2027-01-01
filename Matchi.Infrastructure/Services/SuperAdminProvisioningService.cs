using Matchi.Application.Common.Interfaces;
using Matchi.Domain.Entities;
using Matchi.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace Matchi.Infrastructure.Services;

public sealed class SuperAdminProvisioningService : ISuperAdminProvisioningService
{
    private const string RoleCode = "SUPERADMIN";

    private readonly MatchiDbContext _context;
    private readonly IConfiguration _configuration;

    public SuperAdminProvisioningService(
        MatchiDbContext context,
        IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    public async Task EnsureSuperAdminAsync(
        long userId,
        string verifiedMobile,
        CancellationToken cancellationToken = default)
    {
        var configuredMobile = _configuration["Admin:SuperAdminMobile"]?.Trim();
        if (string.IsNullOrWhiteSpace(configuredMobile)
            || !string.Equals(
                NormalizeMobile(verifiedMobile),
                NormalizeMobile(configuredMobile),
                StringComparison.Ordinal))
        {
            return;
        }

        var role = await _context.Roles
            .FirstOrDefaultAsync(x => x.Code == RoleCode, cancellationToken);

        if (role is null)
        {
            role = new Role
            {
                Name = "مدیر ارشد سیستم",
                Code = RoleCode,
                Description = "Bootstrap system administrator",
                IsActive = true
            };
            await _context.Roles.AddAsync(role, cancellationToken);
            await _context.SaveChangesAsync(cancellationToken);
        }
        else if (!role.IsActive)
        {
            throw new InvalidOperationException(
                "The configured SUPERADMIN role exists but is inactive.");
        }

        var assignmentExists = await _context.UserRoles.AnyAsync(
            x => x.UserId == userId && x.RoleId == role.Id,
            cancellationToken);

        if (assignmentExists)
            return;

        await _context.UserRoles.AddAsync(new UserRole
        {
            UserId = userId,
            RoleId = role.Id,
            CreateDate = DateTime.UtcNow
        }, cancellationToken);

        await _context.SaveChangesAsync(cancellationToken);
    }

    private static string NormalizeMobile(string value) =>
        new(value.Where(char.IsDigit).ToArray());
}
