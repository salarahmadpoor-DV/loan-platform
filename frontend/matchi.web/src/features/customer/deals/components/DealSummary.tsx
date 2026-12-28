import { Stack, Typography } from "@mui/material";
import { t } from "../../../../shared/i18n";
import { OrderNumber } from "../../../../shared/ui/OrderNumber";
import { formatDateTime, formatMoney } from "../../proposals/model/proposalDisplay";
import type { DealDetail, DealSummary } from "../api/dealTypes";
import { DealStatusChip } from "./DealStatusChip";

type DealSummaryProps = {
  deal: DealSummary | DealDetail;
};

export function DealSummary({ deal }: DealSummaryProps) {
  const createdAt = "createDate" in deal ? deal.createDate : deal.acceptedAt;

  return (
    <Stack spacing={1}>
      <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }} useFlexGap>
        <DealStatusChip status={deal.status} />
      </Stack>
      <Typography variant="h6">{deal.requestTitle}</Typography>
      <OrderNumber value={deal.requestId} />
      <Typography variant="body2">
        {t("deal.price")}: {formatMoney(deal.totalPrice)}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {t("deal.created", { date: formatDateTime(createdAt) })}
      </Typography>
      {"createDate" in deal ? (
        <Typography variant="caption" color="text.secondary">
          {t("deal.accepted", { date: formatDateTime(deal.acceptedAt) })}
        </Typography>
      ) : null}
    </Stack>
  );
}
