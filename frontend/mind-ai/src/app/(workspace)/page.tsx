"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ChatSection from "@/src/components/chat/chatSection";
import { getUser } from "@/src/lib/auth";

export default function WorkspacePage() {
  const router = useRouter();

  useEffect(() => {
    if (!getUser()) {
      router.replace("/login");
    }
  }, [router]);

  return <ChatSection />;
}
