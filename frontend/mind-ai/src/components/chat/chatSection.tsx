
"use client";

import { useRef, useState, useEffect } from "react";
import {
  ArrowUp,
  Plus,
  Mic,
  MicOff,
  Paperclip,
  X,
  FileText,
  Image as ImageIcon,
  File,
  Terminal,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Square,
  Volume2,
  MoreHorizontal,
} from "lucide-react";

type Attachment = {
  id: string;
  file: File;
};

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  attachments?: Attachment[];
};

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const hasMessages = messages.length > 0;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = Array.from(e.target.files || []);

    const newAttachments = selectedFiles.map((file) => ({
      id: crypto.randomUUID(),
      file,
    }));

    setAttachments((prev) => [...prev, ...newAttachments]);

    // Allow selecting the same file again later.
    e.target.value = "";
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSend = () => {
    const trimmedInput = input.trim();

    if ((!trimmedInput && attachments.length === 0) || isSending) {
      return;
    }

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedInput,
      attachments: [...attachments],
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setAttachments([]);
    setIsSending(true);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    // Temporary response for frontend development.
    // Replace this with your backend AI API later.
    window.setTimeout(() => {
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Your message has been received. Connect the Mind AI backend to start generating real AI responses.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsSending(false);
    }, 1000);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(
      e.target.scrollHeight,
      180
    )}px`;
  };

  const copyMessage = async (content: string) => {
    await navigator.clipboard.writeText(content);
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("image/")) {
      return <ImageIcon size={16} />;
    }

    if (file.type === "application/pdf") {
      return <FileText size={16} />;
    }

    return <File size={16} />;
  };

  return (
    <section className="relative flex h-dvh min-h-[500px] flex-col overflow-hidden bg-[#080B0A] text-[#E5F0E8]">

      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(57,255,136,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,136,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Chat header */}
      <header className="relative z-10 flex h-[68px] shrink-0 items-center justify-between border-b border-[#202B24] bg-[#080B0A]/95 px-4 sm:px-7">

        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#39FF88]/20 bg-[#39FF88]/[0.06]">
            <Terminal size={18} className="text-[#39FF88]" />
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold tracking-wide">
              Mind AI
            </h2>
            <p className="font-mono text-[9px] tracking-wider text-[#526057]">
              {voiceMode ? "VOICE SESSION" : "AI WORKSPACE"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#39FF88]" />
            <span className="font-mono text-[10px] text-[#829188]">
              SESSION ACTIVE
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Chat options"
            className="rounded-md p-2 text-[#829188] transition-colors hover:bg-[#141B17] hover:text-[#39FF88]"
          >
            <MoreHorizontal size={20} />
          </button>

          {menuOpen && (
            <div className="absolute right-4 top-14 z-30 w-40 border border-[#202B24] bg-[#0D1210] p-1 shadow-xl">
              <button
                onClick={() => {
                  setMessages([]);
                  setMenuOpen(false);
                }}
                className="w-full px-3 py-2 text-left text-xs text-[#829188] hover:bg-[#141B17] hover:text-[#39FF88]"
              >
                Clear conversation
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Messages area */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto">

        {!hasMessages ? (
          /* Welcome screen */
          <div className="flex flex-1 flex-col items-center justify-center px-5 pb-10 text-center">

            <div className="mb-7 flex h-16 w-16 items-center justify-center border border-[#39FF88]/20 bg-[#39FF88]/[0.04]">
              <Terminal size={29} className="text-[#39FF88]" />
            </div>

            <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#39FF88]">
              SYSTEM READY / AWAITING INPUT
            </p>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              What are we working on?
            </h1>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#829188]">
              Ask questions, explore ideas, debug code or upload
              documents to get started.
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
                  title: "Analyze a document",
                  description: "Work with PDFs and uploaded files.",
                  prompt: "Help me analyze a document.",
                },
                {
                  title: "Explore an idea",
                  description: "Think through a new project.",
                  prompt: "Help me explore a new project idea.",
                },
              ].map((item, index) => (
                <button
                  key={index}
                  onClick={() => setInput(item.prompt)}
                  className="border border-[#202B24] bg-[#0D1210]/80 p-4 text-left transition-colors hover:border-[#39FF88]/40 hover:bg-[#111915]"
                >
                  <p className="text-sm font-medium text-[#D4E0D7]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[#526057]">
                    {item.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Conversation */
          <div className="mx-auto w-full max-w-3xl space-y-8 px-4 py-8 sm:px-7">

            {messages.map((message) => (
              <div key={message.id}>

                {message.role === "user" ? (
                  /* User message - right side */
                  <div className="flex justify-end">
                    <div className="max-w-[88%] space-y-2 sm:max-w-[75%]">

                      {message.attachments?.map((attachment) => (
                        <div
                          key={attachment.id}
                          className="flex items-center gap-2 rounded-lg border border-[#39FF88]/20 bg-[#123B27] px-3 py-2"
                        >
                          <span className="text-[#39FF88]">
                            {getFileIcon(attachment.file)}
                          </span>
                          <span className="max-w-[180px] truncate text-xs text-[#E5F0E8]">
                            {attachment.file.name}
                          </span>
                        </div>
                      ))}

                      {message.content && (
                        <div className="rounded-2xl rounded-br-sm bg-[#123B27] px-4 py-3 text-sm leading-7 text-[#E5F0E8]">
                          {message.content}
                        </div>
                      )}

                    </div>
                  </div>
                ) : (
                  /* AI message - left side */
                  <div className="flex items-start gap-3">

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#39FF88]/20 bg-[#39FF88]/[0.06]">
                      <Terminal size={16} className="text-[#39FF88]" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex items-center gap-2">
                        <span className="text-xs font-semibold tracking-wide">
                          MIND AI
                        </span>
                        <span className="font-mono text-[9px] text-[#39FF88]">
                          RESPONSE
                        </span>
                      </div>

                      <p className="whitespace-pre-wrap text-sm leading-7 text-[#C3CEC6]">
                        {message.content}
                      </p>

                      <div className="mt-4 flex items-center gap-3 text-[#526057]">
                        <button
                          onClick={() => copyMessage(message.content)}
                          aria-label="Copy response"
                          className="transition-colors hover:text-[#39FF88]"
                        >
                          <Copy size={15} />
                        </button>
                        <button
                          aria-label="Like response"
                          className="transition-colors hover:text-[#39FF88]"
                        >
                          <ThumbsUp size={15} />
                        </button>
                        <button
                          aria-label="Dislike response"
                          className="transition-colors hover:text-[#39FF88]"
                        >
                          <ThumbsDown size={15} />
                        </button>
                        <button
                          aria-label="Regenerate response"
                          className="transition-colors hover:text-[#39FF88]"
                        >
                          <RefreshCw size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Loading indicator */}
            {isSending && (
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center border border-[#39FF88]/20 bg-[#39FF88]/[0.06]">
                  <Terminal size={16} className="text-[#39FF88]" />
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#829188]">
                    PROCESSING
                  </span>
                  <span className="h-1.5 w-1.5 animate-pulse bg-[#39FF88]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input section */}
      <div className="relative z-10 shrink-0 border-t border-[#202B24] bg-[#080B0A]/95 px-3 pb-4 pt-4 sm:px-6 sm:pb-6">

        <div className="mx-auto max-w-3xl">

          {/* Attachment preview */}
          {attachments.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {attachments.map((attachment) => (
                <div
                  key={attachment.id}
                  className="flex max-w-full items-center gap-2 border border-[#202B24] bg-[#0D1210] px-3 py-2"
                >
                  <span className="text-[#39FF88]">
                    {getFileIcon(attachment.file)}
                  </span>

                  <span className="max-w-[150px] truncate text-xs text-[#D4E0D7]">
                    {attachment.file.name}
                  </span>

                  <button
                    onClick={() => removeAttachment(attachment.id)}
                    aria-label={`Remove ${attachment.file.name}`}
                    className="text-[#829188] hover:text-red-400"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Main composer */}
          <div className="border border-[#303D34] bg-[#0D1210] transition-colors focus-within:border-[#39FF88]/50">

            <textarea
              ref={textareaRef}
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Message Mind AI..."
              rows={1}
              className="max-h-[180px] min-h-[55px] w-full resize-none bg-transparent px-4 pt-4 text-sm leading-6 text-[#E5F0E8] outline-none placeholder:text-[#526057]"
            />

            <div className="flex items-center justify-between px-3 pb-3">

              {/* Left controls */}
              <div className="flex items-center gap-1">

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Attach files"
                  title="Upload files"
                  className="flex h-9 w-9 items-center justify-center text-[#829188] transition-colors hover:bg-[#18251D] hover:text-[#39FF88]"
                >
                  <Plus size={21} />
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,.pdf,.txt,.doc,.docx,.csv,.xlsx,.pptx,.json,.js,.ts,.tsx,.py,.zip"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Attach a file"
                  aria-label="Attach a file"
                  className="hidden h-9 w-9 items-center justify-center text-[#829188] transition-colors hover:text-[#39FF88] sm:flex"
                >
                  <Paperclip size={17} />
                </button>

                <span className="ml-1 hidden font-mono text-[9px] text-[#526057] sm:block">
                  SHIFT + ENTER FOR NEW LINE
                </span>
              </div>

              {/* Right controls */}
              <div className="flex items-center gap-2">

                {/* Voice mode */}
                <button
                  type="button"
                  onClick={() => setVoiceMode((prev) => !prev)}
                  aria-pressed={voiceMode}
                  title="Voice mode"
                  className={`flex h-9 items-center gap-2 border px-3 text-xs transition-colors ${voiceMode
                      ? "border-[#39FF88]/50 bg-[#39FF88]/10 text-[#39FF88]"
                      : "border-transparent text-[#829188] hover:border-[#202B24] hover:text-[#39FF88]"
                    }`}
                >
                  {voiceMode ? (
                    <MicOff size={16} />
                  ) : (
                    <Mic size={16} />
                  )}
                  <span className="hidden sm:inline">
                    {voiceMode ? "Exit voice" : "Voice"}
                  </span>
                </button>

                {/* Send button */}
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={
                    (!input.trim() && attachments.length === 0) ||
                    isSending
                  }
                  aria-label="Send message"
                  className="flex h-9 w-9 items-center justify-center bg-[#39FF88] text-[#080B0A] transition-colors hover:bg-[#63FFA1] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowUp size={19} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <p className="mt-3 text-center font-mono text-[9px] tracking-wide text-[#526057]">
            MIND AI CAN MAKE MISTAKES. VERIFY IMPORTANT INFORMATION.
          </p>
        </div>
      </div>
    </section>
  );
}
