"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { clearAuth, getUser, type AuthUser } from "@/src/lib/auth";

export default function WorkspacePage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const u = getUser();
    if (!u) {
      router.replace("/login");
      return;
    }
    setUser(u);
  }, [router]);

  const handleLogout = () => {
    clearAuth();
    router.push("/login");
  };

  if (!user) {
    return (
      <div className="flex h-full items-center justify-center text-[#829188]">
        <p className="font-mono text-sm">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 text-[#E5F0E8]">
      <p className="font-mono text-sm text-[#829188]">Signed in as</p>
      <p className="text-lg font-semibold">{user.name}</p>
      <p className="text-sm text-[#829188]">{user.email}</p>
      <button
        onClick={handleLogout}
        className="mt-2 rounded-lg border border-[#202B24] px-4 py-2 text-sm text-[#829188] transition-colors hover:border-[#39FF88]/40 hover:text-[#39FF88]"
      >
        Log out
      </button>
    </div>
  );
}
