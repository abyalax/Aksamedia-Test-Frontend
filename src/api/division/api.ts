import type { TAxiosResponse } from "@/common/types/response";
import { api } from "@/lib/axios/api";
import type { IDivision, PayloadDivision } from "./type";

export type TDivisionParams = {
  name: string;
};

export const getDivision = async (): Promise<TAxiosResponse<{ divisions: IDivision[] }>> => {
  return await api.get("/divisions");
};

export const getDivisionByID = (params: { id: string }): Promise<TAxiosResponse<IDivision>> => {
  return api.get(`/divisions/${params.id}`);
};

export const updateDivision = (params: PayloadDivision): Promise<TAxiosResponse<undefined>> => {
  return api.patch(`/divisions/${params.id}`, params);
};

export const deleteDivision = (params: { id: string }): Promise<TAxiosResponse<undefined>> => {
  return api.delete(`/divisions/${params.id}`);
};

export const createDivision = (params: PayloadDivision): Promise<TAxiosResponse<IDivision>> => {
  return api.post("/divisions", params);
};
