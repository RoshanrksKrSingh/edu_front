import React from "react";

export default function InputField({ value, onChange, placeholder, type = "text" }) {
  return (
    <input type={type} value={value} onChange={onChange} placeholder={placeholder}
           className="w-full border px-3 py-2 rounded" />
  );
}
