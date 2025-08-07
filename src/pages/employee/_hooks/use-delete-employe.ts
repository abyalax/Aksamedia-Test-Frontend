import { deleteEmployee } from "@/api/employee/api";
import { MUTATION_KEY } from "@/common/const/mutationkey";
import { QUERY_KEY } from "@/common/const/querykey";
import type { TAxiosResponse } from "@/common/types/response";
import { type UseMutationResult, useMutation } from "@tanstack/react-query";

export const useDeleteEmployee = (): UseMutationResult<TAxiosResponse<undefined>, unknown, { id: string }, unknown> => {
  return useMutation({
    mutationKey: [MUTATION_KEY.EMPLOYEE.DELETE],
    mutationFn: async (payload) => await deleteEmployee(payload),
    meta: { invalidateQueries: [QUERY_KEY.EMPLOYEE.GET_ALL] },
    onSuccess: () => {
      console.log('Successfully deleted product');
    },
    onError: (error) => {
      console.log(error);
    },
  });
};
