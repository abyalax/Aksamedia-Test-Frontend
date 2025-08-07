import { getEmployeeByID } from "@/api/employee/api";
import { QUERY_KEY } from "@/common/const/querykey";
import { useQuery } from "@tanstack/react-query";

export const useGetEmployee = (query: { id: string }) => {
  return useQuery({
    queryKey: [QUERY_KEY.EMPLOYEE.GET_BY_ID, query],
    queryFn: () => getEmployeeByID(query),
    select: (data) => data.data.data,
  });
};
