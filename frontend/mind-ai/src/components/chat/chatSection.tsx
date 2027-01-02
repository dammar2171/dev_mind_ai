"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowUp,
  Mic,
  MicOff,
  Paperclip,
  X,
  FileText,
  Image as ImageIcon,
  File,
  Copy,
  Plus,
  LogOut,
} from "lucide-react";
import { clearAuth } from "@/src/lib/auth";
import {
  createConversation,
  createMessage,
  getConversation,
  type ChatMessage,
} from "@/src/lib/chat";

type Attachment = {
  id: string;
  file: File;
};

type ChatSectionProps = {
  conversationId?: string;
};

const getErrorMessage = (err: unknown) =>
  err instanceof Error
    ? err.message
    : "Something went wrong. Please try again.";

const getFileIcon = (file: File) => {
  if (file.type.startsWith("image/")) return <ImageIcon size={16} />;
  if (file.type === "application/pdf") return <FileText size={16} />;
  return <File size={16} />;
};

export default function ChatSection({ conversationId }: ChatSectionProps) {
  const router = useRouter();
  const [createdConversationId, setCreatedConversationId] = useState<
    string | undefined
  >(undefined);
  const activeConversationId = conversationId ?? createdConversationId;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isLoading, setIsLoading] = useState(Boolean(conversationId));
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [voiceMode, setVoiceMode] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!conversationId) return;

    let cancelled = false;

    (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getConversation(conversationId);
        if (cancelled) return;
        setMessages(data.messages ?? []);
      } catch (err) {
        if (cancelled) return;
        setError(getErrorMessage(err));
        setMessages([]);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [conversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    const next = selectedFiles.map((file) => ({
      id: crypto.randomUUID(),
      file,
    }));
    setAttachments((prev) => [...prev, ...next]);
    e.target.value = "";
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if ((!trimmedInput && attachments.length === 0) || isSending || isLoading)
      return;

    if (attachments.length > 0 && !trimmedInput) {
      setError("Attachments are not supported yet. Add a message to send.");
      return;
    }

    if (attachments.length > 0) {
      setError("Attachments are not supported yet and won't be sent.");
    } else {
      setError(null);
    }

    const content = trimmedInput;
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setIsSending(true);

    const tempId = `temp-${crypto.randomUUID()}`;
    const optimistic: ChatMessage = {
      id: tempId,
      conversationId: activeConversationId ?? "pending",
      modelId: null,
      role: "USER",
      content,
      status: "COMPLETED",
      metadata: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimistic]);

    try {
      let convoId = activeConversationId;
      if (!convoId) {
        const conversation = await createConversation();
        convoId = conversation.id;
        setCreatedConversationId(convoId);
        router.replace(`/chat/${convoId}`);
      }

      const result = await createMessage(convoId, content);
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== tempId),
        result.userMessage,
        result.assistantMessage,
      ]);
      setAttachments([]);
    } catch (err) {
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      setInput(content);
      setError(getErrorMessage(err));
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 180)}px`;
  };

  const copyMessage = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setCreatedConversationId(undefined);
    setInput("");
    setAttachments([]);
    setError(null);
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    router.push("/");
  };

  const handleLogout = () => {
    clearAuth();
    setMessages([]);
    setCreatedConversationId(undefined);
    setInput("");
    setAttachments([]);
    setError(null);
    router.replace("/login");
  };

  const visibleMessages = messages.filter(
    (m) => m.role === "USER" || m.role === "ASSISTANT",
  );
  const hasMessages = visibleMessages.length > 0;

  return (
    <section className="relative flex h-dvh min-h-[500px] flex-col overflow-hidden bg-[#080B0A] text-[#E5F0E8]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(57,255,136,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,136,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <header className="relative z-10 flex h-[68px] shrink-0 items-center justify-between bg-[#080B0A]/95 px-4 sm:px-7">
        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#39FF88]" />
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#829188]">
            SESSION ACTIVE
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={handleNewChat}
            aria-label="Start new chat"
            title="New chat"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-[#202B24] bg-[#0D1210] px-2.5 text-xs font-medium text-[#C8D6CC] transition-colors hover:border-[#39FF88]/35 hover:bg-[#141B17] hover:text-[#39FF88] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#39FF88]/60 sm:px-3"
          >
            <Plus size={15} />
            <span className="hidden sm:inline">New chat</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Log out"
            title="Logout"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-red-500/20 bg-red-500/[0.04] px-2.5 text-xs font-medium text-[#D7A0A0] transition-colors hover:border-red-400/35 hover:bg-red-500/[0.1] hover:text-red-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-400/60 sm:px-3"
          >
            <LogOut size={15} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto">
        {!hasMessages && !isLoading ? (
          <div className="flex flex-1 flex-col items-center justify-center px-5 pb-10 text-center">
            <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#39FF88]">
              SYSTEM READY / AWAITING INPUT
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              What are we working on?
            </h1>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#829188]">
              Ask questions, explore ideas, debug code or start a conversation.
            </p>
            <div className="mt-10 grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                {
                  title: "Write some code",
                  description: "Build, debug and understand code.",
                  prompt: "Help me write and understand some code.",
                },
                {
                  title: "Learn something",
                  description: "Break down complex concepts.",
                  prompt: "Teach me a technical concept step by step.",
                },
                {
                  title: "Debug an issue",
                  description: "Find and fix a problem.",
                  prompt: "Help me debug an issue in my code.",
                },
                {
                  title: "Explore an idea",
                  description: "Think through a new project.",
                  prompt: "Help me explore a new project idea.",
                },
              ].map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setInput(item.prompt)}
                  className="border border-[#202B24] bg-[#0D1210] p-4 text-left transition-colors hover:border-[#39FF88]/30 hover:bg-[#111713]"
                >
                  <p className="text-sm font-medium text-[#E5F0E8]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[#829188]">
                    {item.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
            {isLoading && (
              <p className="font-mono text-sm text-[#829188]">
                Loading conversation...
              </p>
            )}
            {visibleMessages.map((message) => {
              const isUser = message.role === "USER";
              return (
                <div
                  key={message.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] ${isUser ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`px-4 py-3 text-sm leading-6 ${
                        isUser
                          ? "whitespace-pre-wrap bg-[#39FF88]/[0.1] text-[#E5F0E8] border border-[#39FF88]/20"
                          : "bg-[#0D1210] text-[#E5F0E8] border border-[#202B24]"
                      }`}
                    >
                      {message.status === "FAILED" ? (
                        "This response failed to generate."
                      ) : message.content ? (
                        isUser ? (
                          message.content
                        ) : (
                          <div className="chat-markdown">
                            <ReactMarkdown
                              remarkPlugins={[remarkGfm]}
                              components={{
                                a: ({ href, children }) => (
                                  <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {children}
                                  </a>
                                ),
                              }}
                            >
                              {message.content}
                            </ReactMarkdown>
                          </div>
                        )
                      ) : (
                        "(empty response)"
                      )}
                    </div>
                    {!isUser && message.content && (
                      <button
                        type="button"
                        onClick={() => void copyMessage(message.content)}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#647269] hover:text-[#39FF88]"
                      >
                        <Copy size={12} />
                        Copy
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
            {isSending && (
              <div className="flex justify-start">
                <div className="border border-[#202B24] bg-[#0D1210] px-4 py-3 font-mono text-sm text-[#829188]">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="relative z-10  bg-[#080B0A]/95 px-4 py-4 sm:px-6">
        <div className="mx-auto w-full max-w-3xl">
          {error && (
            <div className="mb-3 border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </div>
          )}

          {attachments.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {attachments.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 border border-[#202B24] bg-[#0D1210] px-3 py-2 text-xs text-[#C8D6CC]"
                >
                  <span className="text-[#39FF88]">
                    {getFileIcon(item.file)}
                  </span>
                  <span className="max-w-[180px] truncate">
                    {item.file.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeAttachment(item.id)}
                    className="text-[#829188] hover:text-[#E5F0E8]"
                    aria-label={`Remove ${item.file.name}`}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="border px-4 border-[#202B24] bg-[#0D1210] flex justify-center items-center">
            <div className="flex items-center gap-1">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={handleFileChange}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-md p-2 text-[#829188] transition-colors hover:bg-[#141B17] hover:text-[#39FF88]"
                aria-label="Attach files"
                title="Attachments not supported yet"
              >
                <Paperclip size={18} />
              </button>
              <button
                type="button"
                onClick={() => setVoiceMode((prev) => !prev)}
                className={`rounded-md p-2 transition-colors hover:bg-[#141B17] ${
                  voiceMode
                    ? "text-[#39FF88]"
                    : "text-[#829188] hover:text-[#39FF88]"
                }`}
                aria-label={
                  voiceMode ? "Disable voice mode" : "Enable voice mode"
                }
                title="Voice mode (UI only)"
              >
                {voiceMode ? <MicOff size={18} /> : <Mic size={18} />}
              </button>
            </div>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Ask Mind AI anything..."
              rows={1}
              className="max-h-[180px] min-h-[56px] w-full resize-none bg-transparent px-4 py-4 text-sm text-[#E5F0E8] outline-none placeholder:text-[#526057]"
            />
            <button
              type="button"
              onClick={() => void handleSend()}
              disabled={
                isSending ||
                isLoading ||
                (!input.trim() && attachments.length === 0)
              }
              className="flex h-9 w-12 items-center justify-center bg-[#39FF88] text-[#080B0A] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <ArrowUp size={18} />
            </button>
          </div>
          <p className="mt-2 text-center font-mono text-[10px] text-[#526057]">
            Mind AI can make mistakes. Check important information.
          </p>
        </div>
      </div>
    </section>
  );
}
