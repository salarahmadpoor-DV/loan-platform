import { Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { t } from "../../../../shared/i18n";
import { EmptyState } from "../../../../shared/ui/EmptyState";
import { ErrorAlert } from "../../../../shared/ui/ErrorAlert";
import { LoadingState } from "../../../../shared/ui/LoadingState";
import { PageHeader } from "../../../../shared/ui/PageHeader";
import { ResponsiveCardGrid } from "../../../../shared/ui/ResponsiveCardGrid";
import { Add } from "../../../../shared/ui/icons";
import { RequestCard } from "../components/RequestCard";
import { useMyRequests } from "../hooks/useMyRequests";
import { useMyDeals } from "../../deals/hooks/useMyDeals";
import { compareMyRequests } from "../model/requestPresentation";

export function RequestListPage() {
  const requestsQuery = useMyRequests();
  const dealsQuery = useMyDeals();
  const isPending = requestsQuery.isPending || dealsQuery.isPending;
  const isError = requestsQuery.isError || dealsQuery.isError;
  const error = requestsQuery.error ?? dealsQuery.error;
  const dealRequestIds = new Set((dealsQuery.data ?? []).map((deal) => deal.requestId));
  const requests = [...(requestsQuery.data ?? [])]
    .filter((request) => !dealRequestIds.has(request.id))
    .sort(compareMyRequests);

  return (
    <>
      <PageHeader
        title={t("request.list.title")}
        description={t("request.list.description")}
        action={
          <Button
            component={RouterLink}
            to="/customer/requests/create"
            variant="contained"
            startIcon={<Add />}
            sx={{ minHeight: 48 }}
          >
            {t("request.list.create")}
          </Button>
        }
      />
      {isPending ? <LoadingState label={t("request.list.loading")} /> : null}
      {isError ? <ErrorAlert error={error} /> : null}
      {!isPending && !isError && requests.length === 0 ? (
        <EmptyState
          title={t("request.list.emptyTitle")}
          body={t("request.list.emptyBody")}
          illustration="requests"
          action={
            <Button component={RouterLink} to="/customer/requests/create" variant="contained" startIcon={<Add />}>
              {t("request.list.create")}
            </Button>
          }
        />
      ) : null}
      {requests.length > 0 ? (
        <ResponsiveCardGrid>
          {requests.map((request) => (
            <RequestCard key={request.id} request={request} />
          ))}
        </ResponsiveCardGrid>
      ) : null}
    </>
  );
}
