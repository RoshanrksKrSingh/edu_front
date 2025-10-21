import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { fakeSignup } from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const { user, token } = await fakeSignup(form);
    localStorage.setItem("edu_token", token);
    localStorage.setItem("edu_user", JSON.stringify(user));
    login({ email: user.email, password: form.password }); // will set context
    navigate("/app/dashboard");
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Sign up</h2>
      <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded shadow-sm">
        <input className="w-full border px-3 py-2 rounded" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/>
        <input className="w-full border px-3 py-2 rounded" placeholder="Email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/>
        <input className="w-full border px-3 py-2 rounded" placeholder="Password" type="password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})}/>
        <button className="w-full py-2 rounded bg-purple-600 text-white">Create account</button>
      </form>
    </div>
  );
}
