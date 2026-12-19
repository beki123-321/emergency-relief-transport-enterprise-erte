"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token") ?? "";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleReset() {
    if (!password || !confirm) {
      setError("Please fill in both fields.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Something went wrong.");
      return;
    }

    setSuccess(true);
    setTimeout(() => router.push("/login"), 2500);
  }

  if (!token) {
    return (
      <p className="text-red-600 text-sm">
        Invalid reset link. Please request a new one.
      </p>
    );
  }

  if (success) {
    return (
      <div className="text-center space-y-2">
        <p className="text-green-700 font-medium">Password updated successfully!</p>
        <p className="text-sm text-gray-500">Redirecting to login...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Enter your new password below.</p>

      {error && (
        <p className="text-red-600 text-sm">{error}</p>
      )}

      <input
        type="password"
        className="w-full border p-2 rounded"
        placeholder="New Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        type="password"
        className="w-full border p-2 rounded"
        placeholder="Confirm New Password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      <button
        onClick={handleReset}
        disabled={loading}
        className="w-full bg-blue-900 text-white p-2 rounded hover:bg-blue-800 disabled:opacity-50"
      >
        {loading ? "Saving..." : "Set New Password"}
      </button>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-[420px] bg-white p-8 shadow-xl border-t-4 border-blue-900">

        <h1 className="text-2xl font-bold text-blue-900 mb-1">
          ELET DERASH TRANSPORT
        </h1>
        <p className="text-sm text-gray-500 mb-6">Set New Password</p>

        <Suspense fallback={<p className="text-sm text-gray-500">Loading...</p>}>
          <ResetPasswordForm />
        </Suspense>

        <div className="mt-6 text-center">
          <Link href="/login" className="text-sm text-blue-700 hover:underline">
            ← Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
}
