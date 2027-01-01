using Matchi.Application.Common.Interfaces;
using Microsoft.Extensions.Configuration;

namespace Matchi.Infrastructure.Services;

public sealed class SuperAdminConfiguration : ISuperAdminConfiguration
{
    public string? Mobile { get; }

    public SuperAdminConfiguration(IConfiguration configuration)
    {
        Mobile = configuration["Admin:SuperAdminMobile"]?.Trim();
    }
}
