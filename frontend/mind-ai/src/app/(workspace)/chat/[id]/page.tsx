"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import ChatSection from "@/src/components/chat/chatSection";
import { getUser } from "@/src/lib/auth";

export default function ChatPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = typeof params.id === "string" ? params.id : undefined;

  useEffect(() => {
    if (!getUser()) {
      router.replace("/login");
    }
  }, [router]);

  if (!id) return null;

  return <ChatSection conversationId={id} />;
}
