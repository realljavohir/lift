export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="12"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M15 15 L15 33"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M26 33 L33 15 L33 33" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27.4 26.8 L31.8 26.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="15" cy="11.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function LogoLockup({
  name,
  sub,
}: {
  name: string;
  sub: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <LogoMark size={38} />
      <div className="leading-none">
        <div className="font-display font-semibold tracking-[0.14em] text-[15px] uppercase">
          {name}
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-gold-500/80 mt-1.5">
          {sub}
        </div>
      </div>
    </div>
  );
}
