import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-2">404</h2>
      <p className="mb-4">Page not found</p>
      <Link to="/" className="text-blue-600">Go Home</Link>
    </div>
  );
}
