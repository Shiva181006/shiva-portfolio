import { cn } from "@/lib/utils";

interface SceneFallbackProps {
  className?: string;
  label?: string;
}

export function SceneFallback({
  className,
  label = "Interactive 3D Terminal Glass Cube showcasing DocuCheck, HireLens AI, Loop Learn, and stack",
}: SceneFallbackProps) {
  return (
    <div
      className={cn(
        "relative mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center select-none",
        className,
      )}
      role="img"
      aria-label={label}
    >
      <div
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(232,80,58,0.18),transparent_68%)] blur-2xl"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 360 360"
        className="animate-gentle-float relative z-10 h-full w-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Ground shadow */}
        <ellipse cx="180" cy="316" rx="116" ry="16" fill="rgba(23,20,18,0.14)" />

        {/* Top Face — Metrics */}
        <polygon points="180,44 290,104 180,164 70,104" fill="#231E1C" stroke="#3A322E" strokeWidth="2" />
        <text x="180" y="102" textAnchor="middle" fill="#FF8A75" fontSize="22" fontWeight="700" fontFamily="system-ui">8.46</text>
        <text x="180" y="122" textAnchor="middle" fill="#D4CBC5" fontSize="10" fontFamily="monospace">MCA HONOURS</text>

        {/* Left Face — DocuCheck */}
        <polygon points="70,104 180,164 180,294 70,234" fill="#151210" stroke="#2D2724" strokeWidth="2" />
        <rect x="92" y="146" width="66" height="8" rx="4" fill="#E8503A" transform="skewY(29)" />
        <rect x="92" y="168" width="52" height="6" rx="3" fill="#FDBA74" fillOpacity="0.8" transform="skewY(29)" />
        <rect x="92" y="186" width="60" height="6" rx="3" fill="#6EE7B7" fillOpacity="0.75" transform="skewY(29)" />

        {/* Right Face — HireLens AI */}
        <polygon points="290,104 180,164 180,294 290,234" fill="#E8503A" stroke="#F16A55" strokeWidth="2" />
        <rect x="202" y="164" width="68" height="8" rx="4" fill="#FFFFFF" transform="skewY(-29)" />
        <rect x="202" y="186" width="52" height="6" rx="3" fill="rgba(255,255,255,0.75)" transform="skewY(-29)" />
        <rect x="202" y="204" width="60" height="6" rx="3" fill="rgba(255,255,255,0.6)" transform="skewY(-29)" />
      </svg>
    </div>
  );
}
