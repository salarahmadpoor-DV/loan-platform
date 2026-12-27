namespace Matchi.Application.Features.Deals;

public sealed record DealSummaryDto(
    long Id,
    long RequestId,
    long ProposalId,
    string RequestTitle,
    string Status,
    decimal TotalPrice,
    DateTime AcceptedAt);

public sealed record DealDetailDto(
    long Id,
    long RequestId,
    long ProposalId,
    long CustomerId,
    string RequestTitle,
    string Status,
    decimal TotalPrice,
    DateTime AcceptedAt,
    DateTime CreateDate,
    DateTime? UpdateDate);

internal static class DealDtoMapper
{
    public static DealSummaryDto ToSummary(Domain.Entities.Deal deal) =>
        new(
            deal.Id,
            deal.RequestId,
            deal.ProposalId,
            deal.Request.Title,
            deal.Status,
            deal.TotalPrice,
            deal.AcceptedAt);

    public static DealDetailDto ToDetail(Domain.Entities.Deal deal) =>
        new(
            deal.Id,
            deal.RequestId,
            deal.ProposalId,
            deal.CustomerId,
            deal.Request.Title,
            deal.Status,
            deal.TotalPrice,
            deal.AcceptedAt,
            deal.CreateDate,
            deal.UpdateDate);
}
