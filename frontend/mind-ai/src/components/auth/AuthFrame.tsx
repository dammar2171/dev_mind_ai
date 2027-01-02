type AuthFrameProps = {
  footerLabel: string;
  children: React.ReactNode;
};

export default function AuthFrame({ footerLabel, children }: AuthFrameProps) {
  return (
    <>
      <div className="rounded-2xl border border-[#202B24] bg-[#0D1210]/95 p-7 shadow-2xl shadow-black/30 sm:p-9">
        {children}
      </div>

      <p className="mt-7 text-center font-mono text-[10px] tracking-wider text-[#526057]">
        <span className="text-[#39FF88]">●</span> MIND AI SYSTEM
        <span className="mx-2">/</span>
        {footerLabel}
      </p>
    </>
  );
}
