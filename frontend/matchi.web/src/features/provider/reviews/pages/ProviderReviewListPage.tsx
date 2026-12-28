import { t } from "../../../../shared/i18n";
import { EmptyState } from "../../../../shared/ui/EmptyState";
import { ErrorAlert } from "../../../../shared/ui/ErrorAlert";
import { LoadingState } from "../../../../shared/ui/LoadingState";
import { PageHeader } from "../../../../shared/ui/PageHeader";
import { ResponsiveCardGrid } from "../../../../shared/ui/ResponsiveCardGrid";
import { ReviewCard } from "../../../customer/reviews/components/ReviewCard";
import { useProviderReviews } from "../../../customer/reviews/hooks/useProviderReviews";
import { useMyProviderProfile } from "../../profile/hooks/useMyProviderProfile";

export function ProviderReviewListPage() {
  const profile = useMyProviderProfile();
  const reviews = useProviderReviews(profile.data?.id);

  return (
    <>
      <PageHeader title={t("provider.reviews.title")} description={t("provider.reviews.description")} />
      {profile.isPending ? <LoadingState /> : null}
      {profile.isError ? <ErrorAlert error={profile.error} /> : null}
      {profile.data && reviews.isPending ? <LoadingState /> : null}
      {reviews.isError ? <ErrorAlert error={reviews.error} /> : null}
      {reviews.data && reviews.data.length === 0 ? (
        <EmptyState title={t("review.list.empty")} body={t("review.list.emptyBody")} />
      ) : null}
      {reviews.data && reviews.data.length > 0 ? (
        <ResponsiveCardGrid>
          {reviews.data.map((review) => <ReviewCard key={review.id} review={review} showTarget={false} />)}
        </ResponsiveCardGrid>
      ) : null}
    </>
  );
}
