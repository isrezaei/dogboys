import { useState } from 'react';
import axios, { AxiosError } from 'axios';
import { toast } from 'react-toastify';

type Props = {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: object;
  header?: Record<string, string>;
};

const baseUrl = 'http://localhost:8080';

type Response = {
  message: null;
  statusCode: null;
  response?: null;
};

const toastId = 'my-toast-id';
export const useAxios = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const httpOperation = async ({
    url,
    method,
    body,
    header,
  }: Props): Promise<Response> => {
    setIsLoading(true);

    try {
      if (method === 'POST') {
        toast.loading('منتظر بمانید', { toastId: toastId });
      }

      const response = await axios({
        url: `${baseUrl}${url}`,
        method,
        data: body,
        headers: header,
        withCredentials: true,
      });

      if (response.data.statusCode !== 200) {
        setIsLoading(false);
        throw new Error();
      }

      if (method === 'POST') {
        toast.update(toastId, {
          type: 'success',
          render: response?.data?.message.persian,
          isLoading: false,
          autoClose: 3000,
        });
      }
      setIsLoading(false);

      return {
        statusCode: response?.data?.statusCode,
        message: response?.data?.message.persian,
        response: response?.data?.result,
      };
    } catch (error: AxiosError) {
      setIsLoading(false);

      if (method === 'POST') {
        toast.update(toastId, {
          type: 'error',
          render: error?.response?.data?.message.persian,
          isLoading: false,
          autoClose: 3000,
        });
      }

      console.log(error?.response?.data);

      return {
        statusCode: error?.response?.data?.statusCode,
        message: error?.response?.data?.message.persian,
        response: error?.response?.data?.result,
      };
    }
  };

  return { httpOperation, isLoading };
};
