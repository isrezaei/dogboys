import { useState } from "react";
import axios, { AxiosError } from "axios";

type Props = {
  url: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  body?: object;
  header?: Record<string, string>;
};

const baseUrl = "https://randomuser.me";

const useAxios = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const httpOperation = async ({ url, method, body, header }: Props) => {
    setIsLoading(true);

    try {
      const response = await axios({
        url: `${baseUrl}${url}`,
        method,
        data: body,
        headers: header,
      });

      if (response.status !== 200) {
        throw new Error();
      }

      return {
        response: response?.data,
      };
    } catch (error) {
      console.error(error);
      alert("Oops server error ");
      throw new Error("Oops server error");
    } finally {
      setIsLoading(false);
    }
  };

  return { httpOperation, isLoading };
};

export default useAxios;
