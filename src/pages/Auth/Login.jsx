import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material/styles";


export default function Login() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "student@example.com", password: "password" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const theme = useTheme();


  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const { user } = await login(form);

      // Redirect based on role
      if (user.role === "admin") navigate("/admin/dashboard");
      else if (user.role === "teacher") navigate("/teacher/dashboard");
      else navigate("/app/dashboard"); // student
    } catch (err) {
      setError("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      <form
  onSubmit={submit}
  style={{ backgroundColor: theme.palette.background.paper }}
  className="space-y-5 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 transition-all"
>
        <div>
          <label className="block text-sm">Email</label>
          <input
            className="w-full border px-3 py-2 rounded"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm">Password</label>
          <input
            type="password"
            className="w-full border px-3 py-2 rounded"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {error && <div className="text-sm text-red-500">{error}</div>}

        <button
          type="submit"
          className="w-full py-2 rounded bg-blue-600 text-white"
        >
          {loading ? "Signing in..." : "Login (fake)"}
        </button>
      </form>

      <div className="mt-4 text-sm text-gray-500">
        Demo credentials: <br />
        Admin: admin@example.com / any password <br />
        Teacher: teacher@example.com / any password <br />
        Student: any other email / any password
      </div>
    </div>
  );
}
