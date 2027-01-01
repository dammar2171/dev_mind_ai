
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Terminal,
  Plus,
  Search,
  MessageSquare,
  Settings,
  UserRound,
  PanelLeftClose,
  MoreHorizontal,
  Command,
  ChevronDown,
  Activity,
  LogOut,
} from "lucide-react";

const conversations = [
  { id: "session-01", title: "Understanding neural networks", time: "2m ago" },
  { id: "session-02", title: "Build a REST API with Node", time: "1h ago" },
  { id: "session-03", title: "Python code optimization", time: "Yesterday" },
  { id: "session-04", title: "Database architecture", time: "Yesterday" },
  { id: "session-05", title: "Explain machine learning", time: "Dec 14" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (path: string) => pathname === path;

  const handleNewChat = () => {
    router.push("/");
  };

  return (
    <aside className="flex h-screen w-[270px] shrink-0 flex-col border-r border-[#202B24] bg-[#0A0E0C] text-[#E5F0E8]">

      {/* Brand header */}
      <div className="flex h-[68px] items-center justify-between border-b border-[#202B24] px-5">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#39FF88]/30 bg-[#39FF88]/[0.07]">
            <Terminal size={17} className="text-[#39FF88]" />
          </div>

          <div>
            <h1 className="text-[15px] font-semibold tracking-tight">
              mind<span className="text-[#39FF88]">.ai</span>
            </h1>
            <p className="font-mono text-[9px] tracking-[0.16em] text-[#526057]">
              INTELLIGENCE SYSTEM
            </p>
          </div>
        </Link>

        <button
          type="button"
          aria-label="Close sidebar"
          className="rounded-md p-2 text-[#647269] transition-colors hover:bg-[#141B17] hover:text-[#E5F0E8]"
        >
          <PanelLeftClose size={17} />
        </button>
      </div>

      {/* System status */}
      <div className="mx-4 mt-5 flex items-center justify-between rounded-md border border-[#202B24] bg-[#0D1210] px-3 py-2.5">
        <div className="flex items-center gap-2">
          <Activity size={14} className="text-[#39FF88]" />
          <span className="font-mono text-[10px] tracking-wider text-[#829188]">
            SYSTEM STATUS
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#39FF88]" />
          <span className="font-mono text-[10px] text-[#39FF88]">
            ONLINE
          </span>
        </div>
      </div>

      {/* Main actions */}
      <div className="px-3 pt-6">
        <p className="mb-3 px-2 font-mono text-[10px] tracking-[0.16em] text-[#526057]">
          WORKSPACE / 01
        </p>

        <button
          onClick={handleNewChat}
          className="group flex h-10 w-full items-center gap-3 rounded-md border border-[#39FF88]/30 bg-[#39FF88]/[0.07] px-3 text-sm text-[#39FF88] transition-colors hover:bg-[#39FF88]/[0.12]"
        >
          <Plus size={17} />
          <span className="font-medium">New conversation</span>
          <span className="ml-auto font-mono text-[10px] text-[#829188]">
            ⌘ N
          </span>
        </button>

        <button
          type="button"
          className="mt-1.5 flex h-10 w-full items-center gap-3 rounded-md px-3 text-sm text-[#829188] transition-colors hover:bg-[#141B17] hover:text-[#E5F0E8]"
        >
          <Search size={16} />
          Search conversations
          <span className="ml-auto font-mono text-[10px] text-[#526057]">
            /
          </span>
        </button>
      </div>

      {/* Conversation history */}
      <div className="mt-8 flex min-h-0 flex-1 flex-col px-3">
        <div className="mb-3 flex items-center justify-between px-2">
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#526057]">
            RECENT SESSIONS
          </p>

          <button
            type="button"
            aria-label="More conversation options"
            className="text-[#526057] transition-colors hover:text-[#E5F0E8]"
          >
            <MoreHorizontal size={16} />
          </button>
        </div>

        <div className="sidebar-scroll flex-1 space-y-1 overflow-y-auto pr-1">
          {conversations.map((conversation, index) => {
            const active = pathname === `/chat/${conversation.id}`;

            return (
              <Link
                key={conversation.id}
                href={`/chat/${conversation.id}`}
                className={`group relative flex items-start gap-2.5 rounded-md px-2.5 py-2.5 transition-colors ${active
                  ? "bg-[#141B17] text-[#E5F0E8]"
                  : "text-[#829188] hover:bg-[#111713] hover:text-[#E5F0E8]"
                  }`}
              >
                {active && (
                  <span className="absolute bottom-2 left-0 top-2 w-[2px] rounded-r bg-[#39FF88]" />
                )}

                <MessageSquare
                  size={15}
                  className={`mt-0.5 shrink-0 ${active ? "text-[#39FF88]" : "text-[#526057]"
                    }`}
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-medium">
                    {conversation.title}
                  </p>
                  <p className="mt-1 font-mono text-[9px] text-[#526057]">
                    {conversation.time}
                  </p>
                </div>

                <span className="font-mono text-[9px] text-[#39463D]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom section */}
      <div className="border-t border-[#202B24] p-3">

        <p className="mb-2 px-2 font-mono text-[10px] tracking-[0.16em] text-[#526057]">
          CONFIGURATION
        </p>

        <Link
          href="/profile"
          className={`flex h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors ${isActive("/profile")
            ? "bg-[#141B17] text-[#39FF88]"
            : "text-[#829188] hover:bg-[#141B17] hover:text-[#E5F0E8]"
            }`}
        >
          <UserRound size={16} />
          Profile
        </Link>

        <Link
          href="/settings"
          className={`flex h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors ${isActive("/settings")
            ? "bg-[#141B17] text-[#39FF88]"
            : "text-[#829188] hover:bg-[#141B17] hover:text-[#E5F0E8]"
            }`}
        >
          <Settings size={16} />
          Settings
        </Link>

        {/* User account */}
        <div className="mt-3 flex items-center gap-3 border-t border-[#202B24] px-2 pt-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#39FF88]/20 bg-[#39FF88]/[0.07] font-mono text-xs font-semibold text-[#39FF88]">
            U
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-[#E5F0E8]">
              User Account
            </p>
            <p className="mt-0.5 truncate font-mono text-[9px] text-[#526057]">
              FREE PLAN
            </p>
          </div>

          <button
            type="button"
            aria-label="Account options"
            className="text-[#647269] transition-colors hover:text-[#E5F0E8]"
          >
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
