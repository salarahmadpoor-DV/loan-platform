import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TableCell, TableRow } from "@mui/material";
import { formatDateTime } from "../../../customer/proposals/model/proposalDisplay";
import { formatExecutionSchedule } from "../../../customer/deals/model/dealDisplay";
import { t } from "../../../../shared/i18n";
import { OrderNumber } from "../../../../shared/ui/OrderNumber";
import { StatusChip, type StatusTone } from "../../../../shared/ui/StatusChip";
import type { ProviderExecution } from "../api/providerExecutionTypes";
import { useCompleteProviderExecution, useStartProviderExecution } from "../hooks/useProviderExecutionActions";
import { providerExecutionStatusLabel } from "../model/providerExecutionDisplay";

function executionTone(status: string): StatusTone {
  const key = status.toLowerCase();
  if (key === "pending" || key === "awaitingcustomerconfirmation") return "pending";
  if (key === "inprogress") return "inProgress";
  if (key === "completed") return "success";
  return "neutral";
}

export function ProviderExecutionTableRow({ execution }: { execution: ProviderExecution }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const status = execution.status.toLowerCase();
  const start = useStartProviderExecution(execution.dealId);
  const complete = useCompleteProviderExecution(execution.dealId);
  const pending = start.isPending || complete.isPending;
  const schedule = formatExecutionSchedule([execution.scheduledDate, execution.scheduledTimeFrom, execution.scheduledTimeTo]);

  return (
    <>
      <TableRow hover>
        <TableCell><OrderNumber value={execution.requestId} compact /></TableCell>
        <TableCell>{execution.requestTitle}</TableCell>
        <TableCell><StatusChip label={providerExecutionStatusLabel(execution.status)} tone={executionTone(execution.status)} /></TableCell>
        <TableCell>{schedule ?? t("provider.executions.noSchedule")}</TableCell>
        <TableCell>{execution.startedAt ? formatDateTime(execution.startedAt) : t("common.notSpecified")}</TableCell>
        <TableCell>{execution.completedAt ? formatDateTime(execution.completedAt) : t("common.notSpecified")}</TableCell>
        <TableCell>
          {status === "pending" ? (
            <Button size="small" variant="contained" disabled={pending} onClick={() => setDialogOpen(true)}>
              {start.isPending ? t("provider.executions.starting") : t("provider.executions.start")}
            </Button>
          ) : status === "inprogress" ? (
            <Button size="small" variant="contained" disabled={pending} onClick={() => { start.reset(); complete.reset(); complete.mutate(execution.id); }}>
              {complete.isPending ? t("provider.executions.completing") : t("provider.executions.complete")}
            </Button>
          ) : null}
        </TableCell>
      </TableRow>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>{t("provider.executions.startConfirmTitle")}</DialogTitle>
        <DialogContent>
          <DialogContentText>{t("provider.executions.startConfirmBody", { title: execution.requestTitle })}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)} color="inherit">{t("common.cancel")}</Button>
          <Button variant="contained" disabled={pending} onClick={() => { setDialogOpen(false); start.reset(); complete.reset(); start.mutate(execution.id); }}>
            {t("provider.executions.start")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
