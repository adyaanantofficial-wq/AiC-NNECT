"use client";

import Link from "next/link";
import { useState } from "react";
import { useSupabaseAuth } from "@/lib/supabase-auth-store";
import { useRouter } from "next/navigation";
import { AlertCircle, Mail, Lock, User } from "lucide-react";
import { useToast } from "@/lib/toast-store";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState({ email: false, username: false, password: false, confirmPassword: false });
  const { signUp } = useSupabaseAuth();
  const router = useRouter();
  const toast = useToast();

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isEmailValid = !touched.email || validateEmail(email);
  const isUsernameValid = !touched.username || (username.length >= 3 && username.length <= 50);
  const isPasswordValid = !touched.password || password.length >= 8;
  const isConfirmPasswordValid = !touched.confirmPassword || password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (username.length < 3 || username.length > 50) {
      setError("Username must be 3-50 characters");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);

    try {
      const result = await signUp(email, password, username);
      if (result.user) {
        toast.success("Account created! Welcome to AIconnect");
        router.push("/main");
      }
    } catch (err: any) {
      const errorMsg = err.message || "Registration failed. Please try again.";
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex items-center justify-center px-4">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: "1s"}}></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
            <User className="text-white" size={24} />
          </div>
          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-gray-400">Join AIconnect today</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
            <AlertCircle size={20} className="flex-shrink-0 text-red-400 mt-0.5" />
            <p className="text-red-200 text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-200">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-500" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched({ ...touched, email: true })}
                className={`w-full pl-10 pr-4 py-3 bg-gray-800/50 border rounded-lg focus:outline-none transition ${
                  isEmailValid
                    ? "border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    : "border-red-500/50 bg-red-500/5"
                }`}
                placeholder="you@example.com"
                required
              />
            </div>
            {touched.email && !isEmailValid && (
              <p className="text-red-400 text-xs mt-1">Please enter a valid email</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-200">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-500" size={18} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onBlur={() => setTouched({ ...touched, username: true })}
                className={`w-full pl-10 pr-4 py-3 bg-gray-800/50 border rounded-lg focus:outline-none transition ${
                  isUsernameValid
                    ? "border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    : "border-red-500/50 bg-red-500/5"
                }`}
                placeholder="your_username"
                required
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">3-50 characters</p>
            {touched.username && !isUsernameValid && (
              <p className="text-red-400 text-xs mt-1">Username must be 3-50 characters</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-200">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-500" size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setTouched({ ...touched, password: true })}
                className={`w-full pl-10 pr-4 py-3 bg-gray-800/50 border rounded-lg focus:outline-none transition ${
                  isPasswordValid
                    ? "border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    : "border-red-500/50 bg-red-500/5"
                }`}
                placeholder="••••••••"
                required
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">At least 8 characters</p>
            {touched.password && !isPasswordValid && (
              <p className="text-red-400 text-xs mt-1">Password must be at least 8 characters</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-200">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-500" size={18} />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setTouched({ ...touched, confirmPassword: true })}
                className={`w-full pl-10 pr-4 py-3 bg-gray-800/50 border rounded-lg focus:outline-none transition ${
                  isConfirmPasswordValid
                    ? "border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    : "border-red-500/50 bg-red-500/5"
                }`}
                placeholder="••••••••"
                required
              />
            </div>
            {touched.confirmPassword && !isConfirmPasswordValid && (
              <p className="text-red-400 text-xs mt-1">Passwords do not match</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || !isEmailValid || !isUsernameValid || !isPasswordValid || !isConfirmPasswordValid}
            className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400 hover:text-blue-300 font-semibold transition">
            Sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
