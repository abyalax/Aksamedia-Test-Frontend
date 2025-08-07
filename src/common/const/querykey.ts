import type { ExtractString } from "@/lib/utils";

export const QUERY_KEY = {
  EMPLOYEE: {
    GET_ALL: 'get-employee-all',
    GET_BY_ID: 'get-employee-by-id',
  },
  DIVISION: {
    GET_ALL: 'get-division-all',
    GET_BY_ID: 'get-division-by-id',
  },
} as const;

export type QueryKey = ExtractString<typeof QUERY_KEY>;
