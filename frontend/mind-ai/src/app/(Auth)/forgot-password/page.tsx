

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  Terminal,
} from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Password reset API will be connected later.
    setSubmitted(true);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080B0A] px-5 py-12 text-[#E5F0E8]">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,136,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,136,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[#39FF88]/[0.04] blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-[440px]">

        {/* Logo */}
        <Link
          href="/login"
          className="mb-10 flex items-center justify-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#39FF88]/30 bg-[#39FF88]/10">
            <Terminal size={21} className="text-[#39FF88]" />
          </div>

          <span className="text-xl font-semibold tracking-tight">
            mind<span className="text-[#39FF88]">.ai</span>
          </span>
        </Link>

        {/* Card */}
        <div className="rounded-2xl border border-[#202B24] bg-[#0D1210]/95 p-7 shadow-2xl shadow-black/30 sm:p-9">

          {!submitted ? (
            <>
              {/* Icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#39FF88]/20 bg-[#39FF88]/[0.08]">
                <Mail size={22} className="text-[#39FF88]" />
              </div>

              {/* Heading */}
              <div className="mb-8">
                <div className="mb-3 font-mono text-[10px] tracking-[0.15em] text-[#39FF88]">
                  ACCOUNT RECOVERY
                </div>

                <h1 className="text-3xl font-semibold tracking-tight">
                  Forgot your password?
                </h1>

                <p className="mt-3 text-sm leading-6 text-[#829188]">
                  No worries. Enter the email address associated with your
                  account and we'll send you instructions to reset your
                  password.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">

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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-12 w-full rounded-lg border border-[#202B24] bg-[#080B0A] pl-11 pr-4 text-sm text-[#E5F0E8] outline-none transition-all placeholder:text-[#526057] focus:border-[#39FF88]/60 focus:ring-2 focus:ring-[#39FF88]/10"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="group flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#39FF88] text-sm font-semibold text-[#080B0A] transition-all hover:bg-[#63FFA1] active:scale-[0.99]"
                >
                  Send reset instructions
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </form>
            </>
          ) : (
            <>
              {/* Success state */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#39FF88]/20 bg-[#39FF88]/[0.08]">
                <CheckCircle2 size={24} className="text-[#39FF88]" />
              </div>

              <div className="mb-7">
                <div className="mb-3 font-mono text-[10px] tracking-[0.15em] text-[#39FF88]">
                  REQUEST SUBMITTED
                </div>

                <h1 className="text-3xl font-semibold tracking-tight">
                  Check your email
                </h1>

                <p className="mt-3 text-sm leading-6 text-[#829188]">
                  If an account exists for{" "}
                  <span className="font-medium text-[#E5F0E8]">
                    {email}
                  </span>
                  , you'll receive password reset instructions shortly.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="w-full rounded-lg border border-[#202B24] py-3 text-sm text-[#D4E0D7] transition-colors hover:border-[#39FF88]/40 hover:text-[#39FF88]"
              >
                Try another email
              </button>
            </>
          )}

          {/* Back to login */}
          <div className="mt-7 border-t border-[#202B24] pt-6">
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 text-sm font-medium text-[#829188] transition-colors hover:text-[#39FF88]"
            >
              <ArrowLeft size={16} />
              Back to sign in
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center font-mono text-[10px] tracking-wider text-[#526057]">
          <span className="text-[#39FF88]">●</span> MIND AI SYSTEM
          <span className="mx-2">/</span>
          ACCOUNT RECOVERY
        </p>
      </div>
    </main>
  );
}
