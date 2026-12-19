"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRequest() {
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Something went wrong.");
      return;
    }

    if (data.token) {
      setToken(data.token);
    } else {
      // Email not found — we still show the token area empty so we don't leak info
      setToken("NOT_FOUND");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-[460px] bg-white p-8 shadow-xl border-t-4 border-blue-900">

        <h1 className="text-2xl font-bold text-blue-900 mb-1">
          ELET DERASH TRANSPORT
        </h1>
        <p className="text-sm text-gray-500 mb-6">Password Reset</p>

        {!token ? (
          <>
            <p className="text-sm text-gray-600 mb-4">
              Enter your admin email address. A reset link will be generated for you.
            </p>

            {error && (
              <p className="text-red-600 text-sm mb-3">{error}</p>
            )}

            <input
              className="w-full border p-2 mb-4 rounded"
              placeholder="Admin Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              onClick={handleRequest}
              disabled={loading}
              className="w-full bg-blue-900 text-white p-2 rounded hover:bg-blue-800 disabled:opacity-50"
            >
              {loading ? "Generating..." : "Generate Reset Link"}
            </button>
          </>
        ) : token === "NOT_FOUND" ? (
          <p className="text-sm text-gray-600">
            If that email exists in our system, a reset link has been generated.
            Please contact your IT administrator.
          </p>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-green-700 font-medium">
              Reset link generated. Copy the link below and open it in your browser, or share it with the user.
            </p>

            <div className="bg-slate-100 p-3 rounded break-all text-xs text-slate-700 select-all">
              {typeof window !== "undefined"
                ? `${window.location.origin}/reset-password?token=${token}`
                : `/reset-password?token=${token}`}
            </div>

            <p className="text-xs text-gray-400">
              This link expires in 1 hour and can only be used once.
            </p>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link href="/login" className="text-sm text-blue-700 hover:underline">
            ← Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
}
