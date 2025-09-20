import React from "react";
import { useForm } from "react-hook-form";
import FormInput from "../components/FormInput";
import { login } from "../api/auth";
import { useAuth } from "../store/useAuth";
import { getMe } from "../api/user";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const { handleSubmit, control } = useForm();
  const setUser = useAuth((s) => s.setUser);

  async function onSubmit(data: any) {
    try {
      const resp = await login({ email: data.email, password: data.password });
      const me = await getMe();
      setUser(me.data);
      if (resp.status === 200) {
        navigate("/dashboard");
      }
    } catch (err: any) {
      alert(err?.response?.data?.error || err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <FormInput name="email" label="Email" control={control} type="email" />
      <FormInput
        name="password"
        label="Password"
        control={control}
        type="password"
      />
      <button
        type="submit"
        className="mt-3 bg-green-600 text-white px-4 py-2 rounded"
      >
        Login
      </button>
    </form>
  );
}
