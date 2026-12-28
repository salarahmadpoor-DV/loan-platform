import { Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { t } from "../../../../shared/i18n";
import { groupByStatus } from "../../../../shared/marketplace/groupByStatus";
import { EmptyState } from "../../../../shared/ui/EmptyState";
import { ErrorAlert } from "../../../../shared/ui/ErrorAlert";
import { LoadingState } from "../../../../shared/ui/LoadingState";
import { PageHeader } from "../../../../shared/ui/PageHeader";
import { ResponsiveCardGrid } from "../../../../shared/ui/ResponsiveCardGrid";
import { ProviderExecutionCard } from "../components/ProviderExecutionCard";
import { ProviderExecutionTableRow } from "../components/ProviderExecutionTableRow";
import { useMyProviderExecutions } from "../hooks/useMyProviderExecutions";
import { providerExecutionStatusLabel } from "../model/providerExecutionDisplay";

export function ProviderExecutionListPage() {
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up("md"));
  const { data, isPending, isError, error, refetch, isFetching } = useMyProviderExecutions();
  const groups = groupByStatus(data ?? [], (item) => item.status, ["Pending", "InProgress", "AwaitingCustomerConfirmation", "Completed", "Cancelled"]);

  return (
    <>
      <PageHeader title={t("provider.executions.title")} description={t("provider.executions.description")} />
      {isPending ? <LoadingState label={t("provider.executions.loading")} /> : null}
      {isError ? (
        <Stack spacing={2}>
          <ErrorAlert error={error} />
          <Button variant="outlined" onClick={() => { void refetch(); }} disabled={isFetching} sx={{ minHeight: 44, alignSelf: "flex-start" }}>
            {t("provider.executions.retry")}
          </Button>
        </Stack>
      ) : null}
      {!isPending && !isError && data?.length === 0 ? (
        <EmptyState title={t("provider.executions.emptyTitle")} body={t("provider.executions.emptyBody")} />
      ) : null}
      {groups.map((group) => (
        <Stack key={group.status} spacing={1.5} sx={{ mb: 3 }}>
          <Typography variant="h6">{providerExecutionStatusLabel(group.status)}</Typography>
          {desktop ? (
            <TableContainer component={Paper} variant="outlined">
              <Table size="medium">
                <TableHead><TableRow>
                  <TableCell>{t("provider.table.orderNumber")}</TableCell>
                  <TableCell>{t("provider.table.title")}</TableCell>
                  <TableCell>{t("provider.table.status")}</TableCell>
                  <TableCell>{t("provider.table.schedule")}</TableCell>
                  <TableCell>{t("provider.table.startedAt")}</TableCell>
                  <TableCell>{t("provider.table.completedAt")}</TableCell>
                  <TableCell>{t("provider.table.actions")}</TableCell>
                </TableRow></TableHead>
                <TableBody>{group.items.map((execution) => <ProviderExecutionTableRow key={execution.id} execution={execution} />)}</TableBody>
              </Table>
            </TableContainer>
          ) : (
            <ResponsiveCardGrid>{group.items.map((execution) => <ProviderExecutionCard key={execution.id} execution={execution} />)}</ResponsiveCardGrid>
          )}
        </Stack>
      ))}
    </>
  );
}
