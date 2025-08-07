import { updateEmployee } from "@/api/employee/api";
import type { PayloadEmployee } from "@/api/employee/type";
import { MUTATION_KEY } from "@/common/const/mutationkey";
import { QUERY_KEY, type QueryKey } from "@/common/const/querykey";
import type { TAxiosResponse } from "@/common/types/response";
import { type UseMutationResult, useMutation } from "@tanstack/react-query";

export const useUpdateEmployee = (): UseMutationResult<TAxiosResponse<undefined>, unknown, PayloadEmployee, QueryKey> => {
  return useMutation({
    mutationKey: [MUTATION_KEY.EMPLOYEE.UPDATE],
    mutationFn: async (payload) => await updateEmployee(payload),
    meta: { invalidateQueries: [QUERY_KEY.EMPLOYEE.GET_ALL] },
    onSuccess: () => {
      console.log('Successfully updated employe');
    },
    onError: (error) => {
      console.log('Faiiled to update employe', error);
    },
  });
};
