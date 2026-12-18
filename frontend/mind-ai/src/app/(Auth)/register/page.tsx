
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  ArrowRight,
  Terminal,
  Check,
} from "lucide-react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      alert("Please accept the terms and conditions.");
      return;
    }

    // Registration API will be connected later.
    console.log("Registration form submitted");
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080B0A] px-5 py-10 text-[#E5F0E8]">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,136,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,136,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[#39FF88]/[0.04] blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-[440px]">

        {/* Logo */}
        <Link href="/" className="mb-8 flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#39FF88]/30 bg-[#39FF88]/10">
            <Terminal size={21} className="text-[#39FF88]" />
          </div>

          <span className="text-xl font-semibold tracking-tight">
            mind<span className="text-[#39FF88]">.ai</span>
          </span>
        </Link>

        {/* Register Card */}
        <div className="rounded-2xl border border-[#202B24] bg-[#0D1210]/95 p-7 shadow-2xl shadow-black/30 sm:p-9">

          {/* Heading */}
          <div className="mb-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#39FF88]/20 bg-[#39FF88]/[0.06] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#39FF88] shadow-[0_0_8px_#39FF88]" />
              <span className="font-mono text-[10px] tracking-[0.15em] text-[#39FF88]">
                CREATE YOUR ACCOUNT
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight">
              Get started with Mind AI
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#829188]">
              Create an account and start exploring a smarter way to work.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-[#D4E0D7]"
              >
                Full name
              </label>

              <div className="group relative">
                <UserRound
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#829188] transition-colors group-focus-within:text-[#39FF88]"
                />

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="h-12 w-full rounded-lg border border-[#202B24] bg-[#080B0A] pl-11 pr-4 text-sm text-[#E5F0E8] outline-none transition-all placeholder:text-[#526057] focus:border-[#39FF88]/60 focus:ring-2 focus:ring-[#39FF88]/10"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#D4E0D7]"
              >
                Email address
              </label>

              <div className="group relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#829188] transition-colors group-focus-within:text-[#39FF88]"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="h-12 w-full rounded-lg border border-[#202B24] bg-[#080B0A] pl-11 pr-4 text-sm text-[#E5F0E8] outline-none transition-all placeholder:text-[#526057] focus:border-[#39FF88]/60 focus:ring-2 focus:ring-[#39FF88]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#D4E0D7]"
              >
                Password
              </label>

              <div className="group relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#829188] transition-colors group-focus-within:text-[#39FF88]"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  className="h-12 w-full rounded-lg border border-[#202B24] bg-[#080B0A] pl-11 pr-12 text-sm text-[#E5F0E8] outline-none transition-all placeholder:text-[#526057] focus:border-[#39FF88]/60 focus:ring-2 focus:ring-[#39FF88]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#829188] transition-colors hover:text-[#39FF88]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <p className="mt-1.5 text-xs text-[#526057]">
                Use at least 8 characters.
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-[#D4E0D7]"
              >
                Confirm password
              </label>

              <div className="group relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#829188] transition-colors group-focus-within:text-[#39FF88]"
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="h-12 w-full rounded-lg border border-[#202B24] bg-[#080B0A] pl-11 pr-12 text-sm text-[#E5F0E8] outline-none transition-all placeholder:text-[#526057] focus:border-[#39FF88]/60 focus:ring-2 focus:ring-[#39FF88]/10"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#829188] transition-colors hover:text-[#39FF88]"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {confirmPassword.length > 0 && (
                <p
                  className={`mt-1.5 text-xs ${password === confirmPassword
                    ? "text-[#39FF88]"
                    : "text-red-400"
                    }`}
                >
                  {password === confirmPassword
                    ? "Passwords match"
                    : "Passwords do not match"}
                </p>
              )}
            </div>

            {/* Terms */}
            <label className="flex cursor-pointer items-start gap-2.5 pt-2 text-xs leading-5 text-[#829188]">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#39FF88]"
              />

              <span>
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="text-[#39FF88] hover:text-[#00D9C0]"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-[#39FF88] hover:text-[#00D9C0]"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            {/* Submit */}
            <Link href="/login">
              <button
                type="submit"
                disabled={!acceptedTerms}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#39FF88] text-sm font-semibold text-[#080B0A] transition-all hover:bg-[#63FFA1] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Create account
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </Link>
          </form>

          {/* Login link */}
          <div className="mt-7 border-t border-[#202B24] pt-6 text-center">
            <p className="text-sm text-[#829188]">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-[#39FF88] transition-colors hover:text-[#00D9C0]"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center font-mono text-[10px] tracking-wider text-[#526057]">
          <span className="text-[#39FF88]">●</span> MIND AI SYSTEM
          <span className="mx-2">/</span>
          ACCOUNT REGISTRATION
        </p>
      </div>
    </main>
  );
}
