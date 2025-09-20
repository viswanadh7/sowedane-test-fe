import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { getMe, updateMe } from "../api/user";

export default function Profile() {
  const { handleSubmit, control, reset, register } = useForm();

  useEffect(() => {
    (async () => {
      const resp = await getMe();
      const data = resp.data;
      reset({
        name: data.name,
        firstName: data.encrypted?.firstName,
        lastName: data.encrypted?.lastName,
        phone: data.encrypted?.phone
      });
    })();
  }, []);

  async function onSubmit(values: any) {
    try {
      await updateMe({
        name: values.name,
        encrypted: {
          firstName: values.firstName,
          lastName: values.lastName,
          phone: values.phone
        }
      });
      alert("Profile updated");
    } catch (err: any) {
      alert(err?.response?.data?.error || err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>
      <div className="mb-4">
        <label className="block mb-1">Name</label>
        <input {...register("name")} className="w-full border px-3 py-2 rounded" />
      </div>
      <div className="mb-4">
        <label className="block mb-1">First Name (private)</label>
        <input {...register("firstName")} className="w-full border px-3 py-2 rounded" />
      </div>
      <div className="mb-4">
        <label className="block mb-1">Last Name (private)</label>
        <input {...register("lastName")} className="w-full border px-3 py-2 rounded" />
      </div>
      <div className="mb-4">
        <label className="block mb-1">Phone (private)</label>
        <input {...register("phone")} className="w-full border px-3 py-2 rounded" />
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
    </form>
  );
}