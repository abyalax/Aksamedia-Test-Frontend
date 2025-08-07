import axios from 'axios';
import type { AxiosRequestConfig } from 'axios';
import { CREDENTIAL } from '@/common/const/credential';

export const axiosRequest: AxiosRequestConfig = {
  baseURL: CREDENTIAL.API.base_url,
  withCredentials: true,
};

export const api = axios.create(axiosRequest);

api.interceptors.response.use(
  response => response,
  async error => {
    const response = error.response.data;

    if (error.code === 'ERR_NETWORK') {
      console.log('ERR_NETWORK: ', error);
      console.log('response error: ', response);
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);
