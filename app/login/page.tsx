"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function login() {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) router.push("/admin");
    else alert("Invalid credentials");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <div className="w-[420px] bg-white p-8 shadow-xl border-t-4 border-blue-900">

        <h1 className="text-2xl font-bold text-blue-900 mb-2">
          ELET DERASH TRANSPORT ENTERPRISE
        </h1>

        <p className="text-sm text-gray-600 mb-6">
          Official ICT Administration Login
        </p>

        <input
          className="w-full border p-2 mb-3"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full border p-2 mb-3"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-blue-900 text-white p-2"
        >
          Sign In
        </button>

        <p className="text-sm text-center mt-4">
          <Link href="/forgot-password" className="text-blue-700 hover:underline">
            Forgot Password?
          </Link>
        </p>

      </div>

    </div>
  );
}