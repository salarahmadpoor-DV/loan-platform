import { Button, Divider, Stack, Typography } from "@mui/material";
import { Link as RouterLink, useParams } from "react-router-dom";
import { ApiError } from "../../../../shared/api/errors";
import { t } from "../../../../shared/i18n";
import { buildCustomerJourney } from "../../../../shared/marketplace/customerJourney";
import { AppCard } from "../../../../shared/ui/AppCard";
import { EmptyState } from "../../../../shared/ui/EmptyState";
import { ErrorAlert } from "../../../../shared/ui/ErrorAlert";
import { JourneyTimeline } from "../../../../shared/ui/JourneyTimeline";
import { LoadingState } from "../../../../shared/ui/LoadingState";
import { PageHeader } from "../../../../shared/ui/PageHeader";
import { PriceSummary } from "../../../../shared/ui/PriceSummary";
import { StatusChip } from "../../../../shared/ui/StatusChip";
import { requestKindLabel } from "../../requests/api/requestTypes";
import { useRequest } from "../../requests/hooks/useRequest";
import type { ProposalDetail, ProposalItem } from "../api/proposalTypes";
import { AcceptProposalButton } from "../components/AcceptProposalButton";
import { ProposalStatusChip } from "../components/ProposalStatusChip";
import { RejectProposalButton } from "../components/RejectProposalButton";
import { useProposal } from "../hooks/useProposal";
import {
  formatDateTime,
  formatMoney,
  formatProposalSchedule,
  parsePositiveId,
  proposalItemsSubtotal,
  proposerPartyLabel,
} from "../model/proposalDisplay";

export function ProposalDetailPage() {
  const { id } = useParams();
  const proposalId = parsePositiveId(id);
  const { data, isPending, isError, error } = useProposal(proposalId);

  if (proposalId == null) {
    return (
      <ErrorAlert
        error={new ApiError({ status: 400, userMessage: t("proposal.invalidLink") })}
      />
    );
  }

  return (
    <>
      <PageHeader title={t("proposal.detail.title")} />
      {isPending ? <LoadingState label={t("proposal.detail.loading")} /> : null}
      {isError ? <ErrorAlert error={error} /> : null}
      {data ? <ProposalDetailBody proposal={data} /> : null}
    </>
  );
}

function ProposalDetailBody({ proposal }: { proposal: ProposalDetail }) {
  const requestQuery = useRequest(proposal.requestId);
  const items = [...proposal.items].sort(
    (a, b) => a.displayOrder - b.displayOrder || a.id - b.id,
  );
  const schedule = formatProposalSchedule(proposal);
  const accepted = proposal.status.toLowerCase() === "accepted";
  const journey = buildCustomerJourney({
    current: "proposal",
    requestId: proposal.requestId,
    requestExists: Boolean(requestQuery.data),
    proposalAccepted: accepted,
  });

  return (
    <Stack spacing={2}>
      <JourneyTimeline steps={journey} />
      <AppCard>
        <Stack spacing={2.25}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
            <Stack spacing={0.5}>
              <Typography variant="h6">{proposerPartyLabel(proposal.proposerType, proposal.proposerId)}</Typography>
              <Typography variant="body2" color="text.secondary">
                {t("proposal.compare.type")}: {proposal.proposerType}
              </Typography>
            </Stack>
            <ProposalStatusChip status={proposal.status} />
          </Stack>
          <Typography variant="caption" color="text.secondary">
            {t("proposal.created", { date: formatDateTime(proposal.createDate) })}
            {proposal.expireAt ? ` · ${t("proposal.expire", { date: formatDateTime(proposal.expireAt) })}` : ""}
          </Typography>

          <Divider />
          <Stack spacing={1}>
            <Typography variant="subtitle1" fontWeight={700}>{t("proposal.detail.request")}</Typography>
            {requestQuery.isPending ? <LoadingState label={t("request.detail.loading")} /> : null}
            {requestQuery.isError ? <ErrorAlert error={requestQuery.error} /> : null}
            {requestQuery.data ? (
              <>
                <Typography variant="body1" fontWeight={600}>{requestQuery.data.title}</Typography>
                <StatusChip label={requestKindLabel(requestQuery.data.requestType)} tone="info" />
                <Button component={RouterLink} to={`/customer/requests/${proposal.requestId}`} variant="text" sx={{ alignSelf: "flex-start" }}>
                  {t("proposal.detail.openRequest")}
                </Button>
              </>
            ) : null}
          </Stack>

          <Divider />
          <Stack spacing={1}>
            <Typography variant="subtitle1" fontWeight={700}>{t("proposal.detail.items")}</Typography>
            {items.length === 0 ? <Typography variant="body2" color="text.secondary">{t("proposal.detail.noItems")}</Typography> : null}
            {items.map((item) => {
              const isService = item.itemType.toLowerCase() === "service";
              const label = isService
                ? t("proposal.detail.itemService", { id: item.serviceId ?? "—" })
                : t("proposal.detail.itemProduct", { id: item.productId ?? "—" });
              return (
                <Stack key={item.id} spacing={0.5} sx={{ py: 1 }}>
                  <Typography variant="body1" fontWeight={600}>{label}</Typography>
                  {item.description ? <Typography variant="body2" color="text.secondary">{item.description}</Typography> : null}
                  <Typography variant="body2">{item.quantity} × {formatMoney(item.unitPrice)} = {formatMoney(item.totalPrice)}</Typography>
                </Stack>
              );
            })}
          </Stack>

          <Divider />
          <Stack spacing={1}>
            <Typography variant="subtitle1" fontWeight={700}>{t("proposal.detail.message")}</Typography>
            <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
              {proposal.message?.trim() ? proposal.message : t("proposal.noMessage")}
            </Typography>
            <Typography variant="subtitle2">{t("proposal.detail.schedule")}</Typography>
            <Typography variant="body2">{schedule ?? t("proposal.compare.noSchedule")}</Typography>
          </Stack>

          <Divider />
          <Stack spacing={1.5}>
            <Typography variant="subtitle1" fontWeight={700}>{t("proposal.pricingSummary")}</Typography>
            <PriceSummary
              subtotal={proposalItemsSubtotal(proposal.items)}
              deliveryFee={proposal.deliveryFee}
              total={proposal.totalPrice}
            />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
              <AcceptProposalButton proposalId={proposal.id} status={proposal.status} fullWidth />
              <RejectProposalButton proposalId={proposal.id} status={proposal.status} fullWidth />
            </Stack>
          </Stack>
        </Stack>
      </AppCard>
    </Stack>
  );
}
