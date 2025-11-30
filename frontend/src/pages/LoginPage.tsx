import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function submit(e: any) {
    e.preventDefault();

    const ok = await login(username, password);
    if (!ok) {
      setErr("Invalid credentials");
      return;
    }

    nav("/dashboard");
  }

  return (
    <div className="h-screen flex items-center justify-center text-white bg-black">
      <form className="bg-white/10 p-10 rounded-2xl w-96" onSubmit={submit}>
        <h1 className="text-3xl font-bold mb-6">Login</h1>

        {err && <p className="text-red-400 mb-3">{err}</p>}

        <input
          className="w-full p-3 mb-4 bg-white/10 rounded"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="w-full p-3 mb-4 bg-white/10 rounded"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full p-3 bg-purple-600 rounded-xl hover:bg-purple-700">
          Login
        </button>
      </form>
    </div>
  );
}
