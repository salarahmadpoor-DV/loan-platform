namespace Matchi.Application.Common.Interfaces;

/// <summary>
/// Writes an audit record. Before/after JSON must be deliberately prepared and
/// must not contain OTPs, tokens, passwords, secrets, or unnecessary personal data.
/// </summary>
public interface IAuditLogService
{
    Task WriteAsync(
        string action,
        string entityType,
        long? entityId = null,
        string? sanitizedBeforeJson = null,
        string? sanitizedAfterJson = null,
        string? ipAddress = null,
        string? userAgent = null,
        string? correlationId = null,
        CancellationToken cancellationToken = default);
}
