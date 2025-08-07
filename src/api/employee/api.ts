import type { TAxiosResponse } from "@/common/types/response";
import { api } from "@/lib/axios/api";
import type { IEmployee, PayloadEmployee } from "./type";

export type TEmployeeParams = {
  email: string;
  password: string;
};

export const getEmployee = async (payload: TEmployeeParams): Promise<TAxiosResponse<{ employees: IEmployee[] }>> => {
  return await api.get("/employees", { params: payload });
};

export const getEmployeeByID = (params: { id: string }): Promise<TAxiosResponse<{ employee: IEmployee }>> => {
  return api.get(`/employees/${params.id}`);
};

export const updateEmployee = (params: PayloadEmployee): Promise<TAxiosResponse<undefined>> => {
  return api.patch(`/employees/${params.id}`, params);
};

export const deleteEmployee = (params: { id: string }): Promise<TAxiosResponse<undefined>> => {
  return api.delete(`/employees/${params.id}`);
};

export const createEmployee = (params: PayloadEmployee): Promise<TAxiosResponse<undefined>> => {
  return api.post("/employees", params);
};
