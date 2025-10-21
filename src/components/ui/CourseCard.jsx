import React from "react";

export default function CourseCard({ title, subtitle }) {
  return (
    <div className="border rounded p-4">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-gray-500">{subtitle}</div>
    </div>
  );
}
