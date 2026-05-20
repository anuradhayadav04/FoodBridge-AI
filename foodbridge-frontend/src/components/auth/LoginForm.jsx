"use client";

import { useForm } from "react-hook-form";
import { loginUser } from "@/services/auth.service";

export default function LoginForm() {
  const { register, handleSubmit } =
    useForm();

  const onSubmit = async (data) => {
    try {
      const response =
        await loginUser(data);

      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <input
        {...register("email")}
        placeholder="Email"
      />

      <input
        {...register("password")}
        type="password"
        placeholder="Password"
      />

      <button type="submit">
        Login
      </button>
    </form>
  );
}