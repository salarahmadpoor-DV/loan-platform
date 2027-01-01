using Matchi.Domain.Common;

namespace Matchi.Domain.Entities;

/// <summary>
/// Immutable record of an important application or administrative action.
/// Audit records intentionally do not have a user foreign key so history survives account removal.
/// </summary>
public sealed class AuditLog : Entity
{
    public long? ActorUserId { get; private set; }
    public string Action { get; private set; } = null!;
    public string EntityType { get; private set; } = null!;
    public long? EntityId { get; private set; }
    public string? BeforeJson { get; private set; }
    public string? AfterJson { get; private set; }
    public string? IpAddress { get; private set; }
    public string? UserAgent { get; private set; }
    public string? CorrelationId { get; private set; }
    public DateTime CreatedAtUtc { get; private set; }

    private AuditLog()
    {
    }

    public AuditLog(
        long? actorUserId,
        string action,
        string entityType,
        long? entityId,
        string? beforeJson,
        string? afterJson,
        string? ipAddress,
        string? userAgent,
        string? correlationId,
        DateTime createdAtUtc)
    {
        ActorUserId = actorUserId;
        Action = action;
        EntityType = entityType;
        EntityId = entityId;
        BeforeJson = beforeJson;
        AfterJson = afterJson;
        IpAddress = ipAddress;
        UserAgent = userAgent;
        CorrelationId = correlationId;
        CreatedAtUtc = createdAtUtc;
    }
}
