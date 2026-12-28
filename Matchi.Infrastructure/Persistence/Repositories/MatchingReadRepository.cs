using Matchi.Application.Common.Interfaces;
using Matchi.Application.Features.Matching;
using Matchi.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Matchi.Infrastructure.Persistence.Repositories;

public sealed class MatchingReadRepository : IMatchingReadRepository
{
    private readonly MatchiDbContext _context;

    public MatchingReadRepository(MatchiDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<MatchingCandidateRow>> FindProviderMatchesAsync(
        MatchingCriteria criteria,
        CancellationToken cancellationToken = default)
    {
        var serviceIds = criteria.ServiceIds.ToList();
        var productIds = criteria.ProductIds.ToList();
        var categoryIds = criteria.ProductCategoryIds.ToList();
        var attributeIds = criteria.ServiceAttributeIds.ToList();
        var city = criteria.City;
        var province = criteria.Province;
        var district = criteria.District;
        var dayOfWeek = criteria.DayOfWeek;
        var timeFrom = criteria.TimeFrom;
        var timeTo = criteria.TimeTo;
        var isFlexible = criteria.IsFlexible;
        var requireService = criteria.RequireService;
        var requireProduct = criteria.RequireProduct;
        var hasLocation = city is not null || province is not null || district is not null;
        var hasSchedule = dayOfWeek.HasValue;
        var hasAttributes = attributeIds.Count > 0;
        var hasProducts = productIds.Count > 0 || categoryIds.Count > 0;

        var query =
            from provider in _context.Providers.AsNoTracking()
            where !provider.IsDeleted && provider.Status == "Active"
        /// Catalog: any requested service id on an active, non-deleted ProviderService.
        let serviceMatch = serviceIds.Count != 0 && _context.ProviderServices.Any(link =>
                link.ProviderId == provider.Id
                && !link.IsDeleted
                && link.IsActive
                && serviceIds.Contains(link.ServiceId))
            let productMatch = hasProducts && _context.ProviderProducts.Any(link =>
                link.ProviderId == provider.Id
                && !link.IsDeleted
                && link.IsAvailable
                && (productIds.Contains(link.ProductId)
                    || _context.Products.Any(product =>
                        product.Id == link.ProductId
                        && !product.IsDeleted
                        && categoryIds.Contains(product.CategoryId))))
            where (!requireService || serviceMatch) && (!requireProduct || productMatch)
            let capabilityMatch = hasAttributes && _context.ProviderCapabilities.Any(capability =>
                capability.ProviderId == provider.Id
                && !capability.IsDeleted
                && attributeIds.Contains(capability.ServiceAttributeId))
            let areaMatch = hasLocation && _context.ProviderServiceAreas.Any(area =>
                area.ProviderId == provider.Id
                && !area.IsDeleted
                && area.IsActive
                && ((city != null && area.City != null && area.City.ToLower() == city)
                    || (province != null && area.Province != null && area.Province.ToLower() == province)
                    || (district != null && area.District != null && area.District.ToLower() == district)))
            let availabilityMatch = hasSchedule && _context.ProviderAvailabilities.Any(slot =>
                slot.ProviderId == provider.Id
                && !slot.IsDeleted
                && slot.IsAvailable
                && slot.DayOfWeek == dayOfWeek
                && (isFlexible
                    || timeFrom == null
                    || timeTo == null
                    || (slot.TimeFrom < timeTo && timeFrom < slot.TimeTo)))
            select new MatchingCandidateRow(
                MatchCandidateType.Provider,
                provider.Id,
                provider.Name,
                (serviceMatch ? MatchingScores.Service : 0)
                + (productMatch ? MatchingScores.Product : 0)
                + (capabilityMatch ? MatchingScores.Capability : 0)
                + (areaMatch ? MatchingScores.Area : 0)
                + (availabilityMatch ? MatchingScores.Availability : 0),
                areaMatch,
                null);

        var rows = await query.ToListAsync(cancellationToken);
        return await ApplyProviderGeoAsync(rows, criteria, cancellationToken);
    }

    public async Task<IReadOnlyList<MatchingCandidateRow>> FindBusinessMatchesAsync(
        MatchingCriteria criteria,
        CancellationToken cancellationToken = default)
    {
        var serviceIds = criteria.ServiceIds.ToList();
        var productIds = criteria.ProductIds.ToList();
        var categoryIds = criteria.ProductCategoryIds.ToList();
        var city = criteria.City;
        var province = criteria.Province;
        var district = criteria.District;
        var dayOfWeek = criteria.DayOfWeek;
        var timeFrom = criteria.TimeFrom;
        var timeTo = criteria.TimeTo;
        var isFlexible = criteria.IsFlexible;
        var requireService = criteria.RequireService;
        var requireProduct = criteria.RequireProduct;
        var hasLocation = city is not null || province is not null || district is not null;
        var hasSchedule = dayOfWeek.HasValue;
        var hasProducts = productIds.Count > 0 || categoryIds.Count > 0;

        var query =
            from business in _context.Businesses.AsNoTracking()
            where !business.IsDeleted && business.Status == "Active"
            let serviceMatch = serviceIds.Count != 0 && _context.BusinessServices.Any(link =>
                link.BusinessId == business.Id
                && !link.IsDeleted
                && link.IsActive
                && serviceIds.Contains(link.ServiceId))
            let productMatch = hasProducts && _context.BusinessProducts.Any(link =>
                link.BusinessId == business.Id
                && !link.IsDeleted
                && link.IsAvailable
                && (productIds.Contains(link.ProductId)
                    || _context.Products.Any(product =>
                        product.Id == link.ProductId
                        && !product.IsDeleted
                        && categoryIds.Contains(product.CategoryId))))
            where (!requireService || serviceMatch) && (!requireProduct || productMatch)
            let areaMatch = hasLocation && _context.BusinessServiceAreas.Any(area =>
                area.BusinessId == business.Id
                && !area.IsDeleted
                && area.IsActive
                && ((city != null && area.City != null && area.City.ToLower() == city)
                    || (province != null && area.Province != null && area.Province.ToLower() == province)
                    || (district != null && area.District != null && area.District.ToLower() == district)))
            let availabilityMatch = hasSchedule && _context.BusinessAvailabilities.Any(slot =>
                slot.BusinessId == business.Id
                && !slot.IsDeleted
                && slot.IsAvailable
                && slot.DayOfWeek == dayOfWeek
                && (isFlexible
                    || timeFrom == null
                    || timeTo == null
                    || (slot.TimeFrom < timeTo && timeFrom < slot.TimeTo)))
            select new MatchingCandidateRow(
                MatchCandidateType.Business,
                business.Id,
                business.Name,
                (serviceMatch ? MatchingScores.Service : 0)
                + (productMatch ? MatchingScores.Product : 0)
                + (areaMatch ? MatchingScores.Area : 0)
                + (availabilityMatch ? MatchingScores.Availability : 0),
                areaMatch,
                null);

        var rows = await query.ToListAsync(cancellationToken);
        return await ApplyBusinessGeoAsync(rows, criteria, cancellationToken);
    }

    public async Task<IReadOnlyList<Request>> ListOpenEligibleRequestsForProviderAsync(
        long providerId,
        CancellationToken cancellationToken = default)
    {
        var providerIsActive = await _context.Providers.AnyAsync(
            provider => provider.Id == providerId && !provider.IsDeleted && provider.Status == "Active",
            cancellationToken);

        if (!providerIsActive)
            return [];

        var eligible = _context.Requests.AsNoTracking()
            .Where(request => !request.IsDeleted && request.Status == "Open")
            .Where(request => !request.Deals.Any(deal => !deal.IsDeleted))
            .Where(request =>
                (!request.Services.Any(service => !service.IsDeleted)
                    || _context.ProviderServices.Any(link =>
                        link.ProviderId == providerId
                        && !link.IsDeleted
                        && link.IsActive
                        && request.Services.Any(service =>
                            !service.IsDeleted && service.ServiceId == link.ServiceId)))
                && (request.Services.Any(service => !service.IsDeleted)
                    || !request.Products.Any(product => !product.IsDeleted)
                    || _context.ProviderProducts.Any(link =>
                        link.ProviderId == providerId
                        && !link.IsDeleted
                        && link.IsAvailable
                        && (request.Products.Any(product =>
                                !product.IsDeleted && product.ProductId == link.ProductId)
                            || _context.Products.Any(catalog =>
                                catalog.Id == link.ProductId
                                && !catalog.IsDeleted
                                && request.Products.Any(product =>
                                    !product.IsDeleted
                                    && product.ProductCategoryId == catalog.CategoryId))))));

        return await eligible
            .Include(request => request.Proposals)
            .Include(request => request.Services)
                .ThenInclude(service => service.Service)
                    .ThenInclude(service => service!.Category)
            .Include(request => request.Products)
                .ThenInclude(product => product.ProductCategory)
            .Include(request => request.Locations)
                .ThenInclude(location => location.Province)
            .Include(request => request.Locations)
                .ThenInclude(location => location.City)
            .Include(request => request.Locations)
                .ThenInclude(location => location.District)
            .OrderByDescending(request => request.CreateDate)
            .ThenByDescending(request => request.Id)
            .ToListAsync(cancellationToken);
    }

    /// <summary>
    /// Geographic overlay only. Does not join BusinessProvider; independent Providers remain eligible.
    /// </summary>
    private async Task<IReadOnlyList<MatchingCandidateRow>> ApplyProviderGeoAsync(
        IReadOnlyList<MatchingCandidateRow> candidates,
        MatchingCriteria criteria,
        CancellationToken cancellationToken)
    {
        if (!GeoDistance.IsValidPoint(criteria.Latitude, criteria.Longitude) || candidates.Count == 0)
            return candidates;

        var ids = candidates.Select(c => c.CandidateId).Distinct().ToList();
        var areas = await _context.ProviderServiceAreas.AsNoTracking()
            .Where(area => ids.Contains(area.ProviderId) && !area.IsDeleted && area.IsActive)
            .Select(area => new ServiceAreaGeo(
                area.ProviderId,
                area.Lat,
                area.Lng,
                area.Radius,
                area.IsActive,
                area.IsDeleted))
            .ToListAsync(cancellationToken);

        return MatchingGeo.Apply(candidates, areas, criteria.Latitude, criteria.Longitude);
    }

    private async Task<IReadOnlyList<MatchingCandidateRow>> ApplyBusinessGeoAsync(
        IReadOnlyList<MatchingCandidateRow> candidates,
        MatchingCriteria criteria,
        CancellationToken cancellationToken)
    {
        if (!GeoDistance.IsValidPoint(criteria.Latitude, criteria.Longitude) || candidates.Count == 0)
            return candidates;

        var ids = candidates.Select(c => c.CandidateId).Distinct().ToList();
        var areas = await _context.BusinessServiceAreas.AsNoTracking()
            .Where(area => ids.Contains(area.BusinessId) && !area.IsDeleted && area.IsActive)
            .Select(area => new ServiceAreaGeo(
                area.BusinessId,
                area.Lat,
                area.Lng,
                area.Radius,
                area.IsActive,
                area.IsDeleted))
            .ToListAsync(cancellationToken);

        return MatchingGeo.Apply(candidates, areas, criteria.Latitude, criteria.Longitude);
    }
}
