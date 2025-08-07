import type { ExtractString } from "@/lib/utils";

export const MUTATION_KEY = {
  AUTH: {
    LOGIN: "login",
    REGISTER: "register",
    LOGOUT: "logout",
  },
  EMPLOYEE: {
    CREATE: "create_employee",
    UPDATE: "update_employee",
    DELETE: "delete_employee",
  },
};

export type MutationKey = ExtractString<typeof MUTATION_KEY>;
