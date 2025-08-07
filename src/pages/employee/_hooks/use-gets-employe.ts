import { getEmployee, type TEmployeeParams } from "@/api/employee/api";
import { QUERY_KEY } from "@/common/const/querykey";
import { useQuery } from "@tanstack/react-query";

export const useGetsEmployee = (query: TEmployeeParams) => {
  return useQuery({
    queryKey: [QUERY_KEY.EMPLOYEE.GET_ALL, query],
    queryFn: () => getEmployee(query),
    select: (data) => data.data,
  });
};
