using Matchi.Application.Common.Interfaces;
using Matchi.Domain.Entities;
using Matchi.Infrastructure.Persistence;

namespace Matchi.Infrastructure.Services;

public sealed class AuditLogService : IAuditLogService
{
    private readonly MatchiDbContext _dbContext;
    private readonly ICurrentUserService _currentUserService;
    private readonly TimeProvider _timeProvider;

    public AuditLogService(
        MatchiDbContext dbContext,
        ICurrentUserService currentUserService,
        TimeProvider timeProvider)
    {
        _dbContext = dbContext;
        _currentUserService = currentUserService;
        _timeProvider = timeProvider;
    }

    public async Task WriteAsync(
        string action,
        string entityType,
        long? entityId = null,
        string? sanitizedBeforeJson = null,
        string? sanitizedAfterJson = null,
        string? ipAddress = null,
        string? userAgent = null,
        string? correlationId = null,
        CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(action))
            throw new ArgumentException("Audit action is required.", nameof(action));

        if (string.IsNullOrWhiteSpace(entityType))
            throw new ArgumentException("Audit entity type is required.", nameof(entityType));

        if (action.Length > 80)
            throw new ArgumentOutOfRangeException(nameof(action), "Audit action cannot exceed 80 characters.");

        if (entityType.Length > 120)
            throw new ArgumentOutOfRangeException(nameof(entityType), "Audit entity type cannot exceed 120 characters.");

        var auditLog = new AuditLog(
            _currentUserService.UserId,
            action.Trim(),
            entityType.Trim(),
            entityId,
            sanitizedBeforeJson,
            sanitizedAfterJson,
            Truncate(ipAddress, 64),
            Truncate(userAgent, 512),
            Truncate(correlationId, 100),
            _timeProvider.GetUtcNow().UtcDateTime);

        await _dbContext.Set<AuditLog>().AddAsync(auditLog, cancellationToken);
        await _dbContext.SaveChangesAsync(cancellationToken);
    }

    private static string? Truncate(string? value, int maxLength)
    {
        if (string.IsNullOrWhiteSpace(value))
            return null;

        var normalized = value.Trim();
        return normalized.Length <= maxLength
            ? normalized
            : normalized[..maxLength];
    }
}
