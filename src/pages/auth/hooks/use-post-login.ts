import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { postLogin, type TLoginParams } from "@/api/auth/api";
import { MUTATION_KEY } from "@/common/const/mutationkey";
import { useSessionStore } from "@/stores/use-session";
import type { TAxiosResponse } from "@/common/types/response";
import type { IUser } from "@/api/user/type";
import { useNavigate } from "react-router-dom";

export const usePostLogin = (): UseMutationResult<TAxiosResponse<{ admin: IUser; token: string }>, unknown, TLoginParams, unknown> => {
  const setSession = useSessionStore((s) => s.setSession);
  const navigate = useNavigate();
  return useMutation({
    mutationKey: [MUTATION_KEY.AUTH.LOGIN],
    mutationFn: async (payload) => await postLogin(payload),
    meta: { invalidateQueries: [] },
    onSuccess: (res) => {
      if (!res.data) return;
      setSession({
        status: "authenticated",
        user: res.data.data?.admin,
      });
      navigate("/employees");
    },
    onError: (error) => {
      console.log(error);
    },
  });
};
