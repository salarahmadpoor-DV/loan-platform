namespace Matchi.Application.Common.Interfaces;

public interface ISuperAdminProvisioningService
{
    Task EnsureSuperAdminAsync(
        long userId,
        string verifiedMobile,
        CancellationToken cancellationToken = default);
}
