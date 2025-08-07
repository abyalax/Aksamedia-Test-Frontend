import { updateEmployee } from "@/api/employee/api";
import { MUTATION_KEY } from "@/common/const/mutationkey";
import { QUERY_KEY } from "@/common/const/querykey";

import type { PayloadEmployee } from "@/api/employee/type";
import type { TAxiosResponse } from "@/common/types/response";
import { type UseMutationResult, useMutation } from "@tanstack/react-query";

export const useUpdateEmployee = (): UseMutationResult<TAxiosResponse<undefined>, unknown, PayloadEmployee, unknown> => {
  return useMutation({
    mutationKey: [MUTATION_KEY.EMPLOYEE.UPDATE],
    mutationFn: async (payload) => await updateEmployee(payload),
    meta: { invalidateQueries: [QUERY_KEY.EMPLOYEE.GET_ALL] },
    onSuccess: () => {
      console.log('useUpdateEmployee onSuccess');
    },
    onError: (error) => {
      console.log(error);
    },
  });
};
