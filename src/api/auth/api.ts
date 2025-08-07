import type { TAxiosResponse } from '@/common/types/response';
import type { IUser } from '@/api/user/type';
import { api } from '@/lib/axios/api';

export type TLoginParams = {
  email: string;
  password: string;
};

export const postLogin = async (payload: TLoginParams): Promise<TAxiosResponse<{admin: IUser, token: string}>> => {
  return await api.post('/login', payload);
};
