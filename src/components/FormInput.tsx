import React from "react";
import { Controller } from "react-hook-form";

type Props = {
  name: string;
  control: any;
  label?: string;
  type?: string;
};

export default function FormInput({ name, control, label, type = "text" }: Props) {
  return (
    <div className="mb-4">
      {label && <label className="block mb-1 text-sm font-medium">{label}</label>}
      <Controller
        name={name}
        control={control}
        defaultValue=""
        render={({ field }) => (
          <input
            {...field}
            type={type}
            className="w-full border rounded px-3 py-2"
          />
        )}
      />
    </div>
  );
}