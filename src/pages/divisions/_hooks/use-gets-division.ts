import { getDivision} from "@/api/division/api";
import { QUERY_KEY } from "@/common/const/querykey";
import { useQuery } from "@tanstack/react-query";

export const useGetsDivision = () => {
  return useQuery({
    queryKey: [QUERY_KEY.DIVISION.GET_ALL],
    queryFn: () => getDivision(),
    select: (data) => data.data,
  });
};
