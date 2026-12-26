using MediatR;
using Matchi.Application.Features.Reviews.Commands.CreateReview;
using Matchi.Application.Features.Reviews.Queries.GetBusinessReviews;
using Matchi.Application.Features.Reviews.Queries.GetProviderReviews;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace Matchi.Api.Controllers;

[ApiController]
[Route("api")]
public class ReviewsController : ControllerBase
{
    private readonly IMediator _mediator;

    public ReviewsController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [Authorize]
    [HttpPost("deals/{dealId:long}/reviews")]
    public async Task<IActionResult> CreateDealReview(
        long dealId,
        [FromBody] CreateDealReviewBody body,
        CancellationToken cancellationToken = default)
    {
        var reviewId = await _mediator.Send(
            new CreateReviewCommand(
                dealId,
                body.Rating,
                body.Comment,
                body.BusinessId,
                body.ProviderId),
            cancellationToken);

        return Ok(new { reviewId });
    }

    [HttpGet("providers/{providerId}/reviews")]
    public async Task<IActionResult> GetProviderReviews(long providerId, CancellationToken cancellationToken = default)
    {
        var reviews = await _mediator.Send(new GetProviderReviewsQuery(providerId), cancellationToken);
        return Ok(reviews);
    }

    [HttpGet("businesses/{businessId}/reviews")]
    public async Task<IActionResult> GetBusinessReviews(long businessId, CancellationToken cancellationToken = default)
    {
        var reviews = await _mediator.Send(new GetBusinessReviewsQuery(businessId), cancellationToken);
        return Ok(reviews);
    }
}


public sealed record CreateDealReviewBody(
    byte Rating,
    string? Comment = null,
    long? BusinessId = null,
    long? ProviderId = null);
