import { Button, Stack, Typography } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";
import PlayArrowOutlinedIcon from "@mui/icons-material/PlayArrowOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import { t } from "../../../../shared/i18n";
import { AppCard } from "../../../../shared/ui/AppCard";
import { EmptyState } from "../../../../shared/ui/EmptyState";
import { ErrorAlert } from "../../../../shared/ui/ErrorAlert";
import { LoadingState } from "../../../../shared/ui/LoadingState";
import { formatDateTime } from "../../proposals/model/proposalDisplay";
import type { ServiceExecution } from "../api/dealTypes";
import { useExecutionAssignments } from "../hooks/useExecutionAssignments";
import { formatExecutionSchedule } from "../model/dealDisplay";
import { useConfirmExecutionCompletion } from "../hooks/useConfirmExecutionCompletion";
import { ExecutionAssignmentInfo } from "./ExecutionAssignmentInfo";
import { ExecutionStatusChip } from "./ExecutionStatusChip";

type ExecutionCardProps = {
  dealId: number;
  execution: ServiceExecution;
};

export function ExecutionCard({ dealId, execution }: ExecutionCardProps) {
  const confirm = useConfirmExecutionCompletion(dealId);
  const assignmentsQuery = useExecutionAssignments(execution.id);
  const schedule = formatExecutionSchedule([
    execution.scheduledDate,
    execution.scheduledTimeFrom,
    execution.scheduledTimeTo,
  ]);
  const assignments = assignmentsQuery.data ?? [];
  const primary = assignments.filter((item) => item.isPrimary);
  const others = assignments.filter((item) => !item.isPrimary);

  return (
    <AppCard>
      <Stack spacing={1.5}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={1}
        >
          <Typography variant="h6">{t("deal.execution.id", { id: execution.id })}</Typography>
          <ExecutionStatusChip status={execution.status} />
        </Stack>
        {execution.businessId != null ? (
          <Typography variant="body2">
            {t("deal.execution.business", { id: execution.businessId })}
          </Typography>
        ) : null}
        <Stack direction="row" spacing={1} alignItems="center">
          <EventOutlinedIcon fontSize="small" color="action" />
          <Typography variant="body2">
            {t("deal.execution.scheduled", {
              value: schedule ?? t("common.notSpecified"),
            })}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center">
          <PlayArrowOutlinedIcon fontSize="small" color="action" />
          <Typography variant="body2">
            {t("deal.execution.started", {
              date: execution.startedAt
                ? formatDateTime(execution.startedAt)
                : t("common.notSpecified"),
            })}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center">
          <TaskAltOutlinedIcon fontSize="small" color="action" />
          <Typography variant="body2">
            {t("deal.execution.completed", {
              date: execution.completedAt
                ? formatDateTime(execution.completedAt)
                : t("common.notSpecified"),
            })}
          </Typography>
        </Stack>
        {execution.status.toLowerCase() === "awaitingcustomerconfirmation" ? (
          <Stack spacing={1} alignItems="flex-start">
            <Typography variant="body2" color="warning.main">
              {t("deal.execution.awaitingCustomerConfirmation")}
            </Typography>
            {confirm.isError ? <ErrorAlert error={confirm.error} /> : null}
            <Button
              variant="contained"
              size="small"
              startIcon={<CheckCircleOutlineIcon />}
              disabled={confirm.isPending}
              onClick={() => confirm.mutate(execution.id)}
            >
              {confirm.isPending
                ? t("deal.execution.confirming")
                : t("deal.execution.confirm")}
            </Button>
          </Stack>
        ) : null}
        <Typography variant="caption" color="text.secondary">
          {t("deal.execution.created", { date: formatDateTime(execution.createDate) })}
        </Typography>

        <Typography variant="subtitle1">{t("deal.assignment.title")}</Typography>
        {assignmentsQuery.isPending ? (
          <LoadingState label={t("deal.assignment.loading")} />
        ) : null}
        {assignmentsQuery.isError ? (
          <Stack spacing={1}>
            <ErrorAlert error={assignmentsQuery.error} />
            <Button
              variant="outlined"
              size="small"
              onClick={() => {
                void assignmentsQuery.refetch();
              }}
              disabled={assignmentsQuery.isFetching}
              sx={{ alignSelf: "flex-start" }}
            >
              {t("deal.assignment.retry")}
            </Button>
          </Stack>
        ) : null}
        {!assignmentsQuery.isPending &&
        !assignmentsQuery.isError &&
        assignments.length === 0 ? (
          <EmptyState title={t("deal.assignment.empty")} body={t("deal.assignment.emptyBody")} />
        ) : null}
        {primary.length > 0 ? (
          <Stack spacing={1}>
            <Typography variant="subtitle2">{t("deal.assignment.primaryHeading")}</Typography>
            {primary.map((assignment) => (
              <ExecutionAssignmentInfo key={assignment.id} assignment={assignment} />
            ))}
          </Stack>
        ) : null}
        {others.length > 0 ? (
          <Stack spacing={1}>
            {others.map((assignment) => (
              <ExecutionAssignmentInfo key={assignment.id} assignment={assignment} />
            ))}
          </Stack>
        ) : null}
      </Stack>
    </AppCard>
  );
}
