"use client";
import React from "react";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useLocalStorage } from "react-use";
import { Button, Input, Stack, Text, VStack } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useAxios from "@/hooks/useAxios";
import { UserResponse } from "@/types";
import { useFormSchema } from "@/hooks/useFormSchema";

interface IFormInput {
  phone: string;
}

const phoneSchema = z.object({
  phone: z
    .string()
    .regex(/^09\d{9}$/, 'The number must be 11 digits long and start with "09'),
});

const Login = () => {
  const router = useRouter();

  const { httpOperation, isLoading } = useAxios();

  const [_, setUser] = useLocalStorage("user", null);

  const { register, handleSubmit, errors } = useFormSchema(phoneSchema);

  const onSubmit = async (data: IFormInput) => {
    const { response }: { response: UserResponse } = await httpOperation({
      url: "/api/?results=1&nat=us",
      method: "GET",
    });

    setUser(response?.results[0] as any);
    router.push("/dashboard");
  };

  return (
    <VStack w={"full"} bg={"whiteAlpha.50"} p={5} rounded={"lg"}>
      <Text fontSize={"sm"} as={"b"}>
        Welcome, Enter your phone
      </Text>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          {...register("phone")}
          variant={"subtle"}
          type={"number"}
          size={"sm"}
          placeholder={"0912 ..."}
          mt={3}
          required
        />
        <Button w={"full"} loading={isLoading} mt={3} size={"xs"} type="submit">
          Login
        </Button>
      </form>
      {errors?.phone ? (
        <Text mt={3} color={"red.500"} fontSize={"xs"} as={"b"}>
          {errors.phone.message}
        </Text>
      ) : null}
    </VStack>
  );
};

export default Login;
