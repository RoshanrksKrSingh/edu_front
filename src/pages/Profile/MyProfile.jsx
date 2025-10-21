import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function MyProfile() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">My Profile</h2>
      {user ? (
        <div className="p-4 bg-white rounded shadow-sm">
          <div><strong>Name:</strong> {user.name}</div>
          <div><strong>Email:</strong> {user.email}</div>
          <div><strong>Role:</strong> {user.role}</div>
        </div>
      ) : (
        <div className="text-gray-500">No profile found.</div>
      )}
    </div>
  );
}
