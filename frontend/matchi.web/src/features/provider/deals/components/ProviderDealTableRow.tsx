import { Button, TableCell, TableRow } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { DealStatusChip } from "../../../customer/deals/components/DealStatusChip";
import { formatDateTime, formatMoney } from "../../../customer/proposals/model/proposalDisplay";
import { queryKeys } from "../../../../shared/api/queryKeys";
import { t } from "../../../../shared/i18n";
import { OrderNumber } from "../../../../shared/ui/OrderNumber";
import { useMyProviderExecutions } from "../../executions/hooks/useMyProviderExecutions";
import { createDealExecution } from "../api/providerDealsApi";
import type { ProviderDeal } from "../api/providerDealTypes";

export function ProviderDealTableRow({ deal }: { deal: ProviderDeal }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const executions = useMyProviderExecutions();
  const hasExecution = (executions.data ?? []).some((item) => item.dealId === deal.id);
  const createExecution = useMutation({
    mutationFn: () => createDealExecution(deal.id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.provider.executions() });
      void queryClient.invalidateQueries({ queryKey: queryKeys.executions.all });
      void queryClient.invalidateQueries({ queryKey: queryKeys.deals.all });
      navigate("/provider/executions");
    },
  });
  const canCreate = deal.status.toLowerCase() === "active" && executions.isSuccess && !hasExecution;

  return (
    <TableRow hover>
      <TableCell><OrderNumber value={deal.requestId} compact /></TableCell>
      <TableCell><DealStatusChip status={deal.status} /></TableCell>
      <TableCell>{formatMoney(deal.totalPrice)}</TableCell>
      <TableCell>{formatDateTime(deal.acceptedAt)}</TableCell>
      <TableCell>
        {canCreate ? (
          <Button size="small" variant="contained" disabled={createExecution.isPending} onClick={() => createExecution.mutate()}>
            {createExecution.isPending ? t("provider.deals.creatingExecution") : t("provider.deals.createExecution")}
          </Button>
        ) : null}
      </TableCell>
    </TableRow>
  );
}
