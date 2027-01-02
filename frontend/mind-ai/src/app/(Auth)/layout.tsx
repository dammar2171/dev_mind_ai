import Link from "next/link";
import { Terminal } from "lucide-react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080B0A] px-5 py-12 text-[#E5F0E8]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,136,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,136,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[#39FF88]/[0.04] blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-[440px]">
        <Link href="/" className="mb-10 flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#39FF88]/30 bg-[#39FF88]/10">
            <Terminal size={21} className="text-[#39FF88]" />
          </div>
          <span className="text-xl font-semibold tracking-tight">
            mind<span className="text-[#39FF88]">.ai</span>
          </span>
        </Link>
        {children}
      </div>
    </main>
  );
}
