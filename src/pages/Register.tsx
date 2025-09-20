import React from "react";
import { useForm } from "react-hook-form";
import FormInput from "../components/FormInput";
import { register as apiRegister } from "../api/auth";

export default function Register() {
  const { handleSubmit, control } = useForm();

  async function onSubmit(data: any) {
    try {
      await apiRegister({
        email: data.email,
        password: data.password,
        name: data.name,
        encrypted: {
          phone: data.phone,
          firstName: data.firstName,
          lastName: data.lastName
        }
      });
      alert("Registered. Check your email for confirmation link.");
    } catch (err: any) {
      alert(err?.response?.data?.error || err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      <FormInput name="email" label="Email" control={control} type="email" />
      <FormInput name="password" label="Password" control={control} type="password" />
      <FormInput name="name" label="Display Name" control={control} />
      <FormInput name="firstName" label="First Name (private)" control={control} />
      <FormInput name="lastName" label="Last Name (private)" control={control} />
      <FormInput name="phone" label="Phone (private)" control={control} />
      <button type="submit" className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">Register</button>
    </form>
  );
}