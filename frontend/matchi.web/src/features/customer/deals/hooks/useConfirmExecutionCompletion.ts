import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../../../../shared/api/queryKeys";
import { confirmExecutionCompletion } from "../api/dealsApi";

export function useConfirmExecutionCompletion(dealId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (executionId: number) => confirmExecutionCompletion(executionId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.executions.byDeal(dealId) });
      void queryClient.invalidateQueries({ queryKey: queryKeys.deals.detail(dealId) });
      void queryClient.invalidateQueries({ queryKey: queryKeys.reviews.all });
    },
  });
}
