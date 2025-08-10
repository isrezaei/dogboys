import { useForm, SubmitHandler, FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ZodSchema, ZodType } from "zod";

export const useFormSchema = <T extends FieldValues>(schema: ZodSchema<T>) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<T>({
    resolver: zodResolver(schema as ZodType<T, any, any>),
  });

  return {
    register,
    handleSubmit,
    errors,
  };
};
