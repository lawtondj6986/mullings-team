import { useId } from "react";

export type ArtVariant = "tower" | "midrise" | "residence" | "townhomes" | "storefront" | "plan";

const NAVY = "#0a1f44";
const NAVY_DEEP = "#061430";
const NAVY_SOFT = "#1d3870";
const GOLD = "#c5a46e";
const BASE = 472;

type Tower = { x: number; w: number; h: number; lines?: "v" | "h" | "none" };

/** A two-faced prism in the manner of the logo's skyline mark. */
function Prism({ x, w, h, lines = "none" }: Tower) {
  const front = Math.round(w * 0.64);
  const top = BASE - h;
  const rise = Math.round(w * 0.2);
  const marks: React.ReactNode[] = [];
  if (lines === "v") {
    for (let i = 1; i <= 3; i++) {
      const lx = x + 10 + i * ((front - 20) / 4);
      marks.push(<line key={i} x1={lx} y1={top + 34} x2={lx} y2={BASE} />);
    }
  }
  if (lines === "h") {
    for (let ly = top + 44; ly < BASE - 14; ly += 20) {
      marks.push(<line key={ly} x1={x + 12} y1={ly} x2={x + front - 8} y2={ly - 4} />);
    }
  }
  return (
    <g>
      <polygon points={`${x},${top} ${x + front},${top - rise} ${x + front},${BASE} ${x},${BASE}`} fill={NAVY} />
      <polygon points={`${x + front},${top - rise} ${x + w},${top} ${x + w},${BASE} ${x + front},${BASE}`} fill={NAVY_DEEP} />
      <polyline
        points={`${x + 5},${BASE} ${x + 5},${top + 6} ${x + front - 3},${top - rise + 8} ${x + front - 3},${BASE}`}
        fill="none"
        stroke={GOLD}
        strokeWidth="2.5"
      />
      <g stroke={GOLD} strokeWidth="2" opacity="0.85">
        {marks}
      </g>
    </g>
  );
}

function Windows({ x, y, cols, rows, w = 20, h = 28, gx = 16, gy = 18 }: {
  x: number; y: number; cols: number; rows: number; w?: number; h?: number; gx?: number; gy?: number;
}) {
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      cells.push(<rect key={`${r}-${c}`} x={x + c * (w + gx)} y={y + r * (h + gy)} width={w} height={h} />);
  return (
    <g fill={NAVY_SOFT} stroke={GOLD} strokeWidth="1.25" strokeOpacity="0.75">
      {cells}
    </g>
  );
}

function Scene({ variant }: { variant: Exclude<ArtVariant, "plan"> }) {
  switch (variant) {
    case "tower":
      return (
        <>
          <Prism x={150} w={96} h={150} />
          <Prism x={258} w={104} h={236} lines="v" />
          <Prism x={372} w={128} h={338} lines="v" />
          <Prism x={512} w={112} h={206} lines="h" />
          <Prism x={628} w={72} h={248} />
        </>
      );
    case "midrise":
      return (
        <>
          <Prism x={110} w={110} h={170} lines="v" />
          <rect x={238} y={188} width={330} height={284} fill={NAVY} />
          <rect x={568} y={206} width={54} height={266} fill={NAVY_DEEP} />
          <polyline points="244,472 244,194 562,194 562,472" fill="none" stroke={GOLD} strokeWidth="2.5" />
          <Windows x={272} y={220} cols={7} rows={4} w={22} h={30} gx={18} gy={22} />
          <rect x={372} y={430} width={62} height={42} fill={NAVY_DEEP} stroke={GOLD} strokeWidth="1.5" />
          <Prism x={640} w={84} h={128} />
        </>
      );
    case "residence":
      return (
        <>
          <polygon points="196,292 356,178 516,292" fill={NAVY_DEEP} />
          <rect x={220} y={292} width={272} height={180} fill={NAVY} />
          <polyline points="204,292 356,184 508,292" fill="none" stroke={GOLD} strokeWidth="2.5" />
          <rect x={430} y={196} width={30} height={64} fill={NAVY} />
          <Windows x={248} y={318} cols={2} rows={1} w={44} h={58} gx={120} />
          <rect x={332} y={384} width={48} height={88} fill={NAVY_DEEP} stroke={GOLD} strokeWidth="1.5" />
          <rect x={492} y={336} width={150} height={136} fill={NAVY_SOFT} />
          <polygon points="484,336 650,336 630,306 492,306" fill={NAVY_DEEP} />
          <rect x={516} y={372} width={102} height={100} fill={NAVY} stroke={GOLD} strokeWidth="1.5" />
          <g stroke={GOLD} strokeWidth="1.25" opacity="0.7">
            <line x1={516} y1={397} x2={618} y2={397} />
            <line x1={516} y1={422} x2={618} y2={422} />
            <line x1={516} y1={447} x2={618} y2={447} />
          </g>
        </>
      );
    case "townhomes":
      return (
        <>
          {[130, 268, 406, 544].map((x, i) => (
            <g key={x}>
              <polygon points={`${x - 6},268 ${x + 63},${i % 2 ? 196 : 180} ${x + 132},268`} fill={NAVY_DEEP} />
              <rect x={x} y={268} width={126} height={204} fill={i % 2 ? NAVY_SOFT : NAVY} />
              <polyline
                points={`${x + 2},268 ${x + 63},${i % 2 ? 204 : 188} ${x + 124},268`}
                fill="none"
                stroke={GOLD}
                strokeWidth="2.5"
              />
              <Windows x={x + 22} y={292} cols={2} rows={2} w={30} h={40} gx={22} gy={20} />
              <rect x={x + 44} y={416} width={38} height={56} fill={NAVY_DEEP} stroke={GOLD} strokeWidth="1.5" />
            </g>
          ))}
        </>
      );
    case "storefront":
      return (
        <>
          <Prism x={96} w={92} h={210} lines="h" />
          <rect x={200} y={300} width={456} height={172} fill={NAVY} />
          <rect x={186} y={278} width={484} height={26} fill={NAVY_DEEP} />
          <line x1={186} y1={304} x2={670} y2={304} stroke={GOLD} strokeWidth="2.5" />
          <rect x={372} y={236} width={112} height={44} fill={NAVY_DEEP} stroke={GOLD} strokeWidth="1.5" />
          {[224, 334, 444, 554].map((x) => (
            <g key={x}>
              <rect x={x} y={334} width={86} height={138} fill={NAVY_SOFT} stroke={GOLD} strokeWidth="1.5" strokeOpacity="0.8" />
              <line x1={x + 43} y1={334} x2={x + 43} y2={472} stroke={GOLD} strokeWidth="1" opacity="0.6" />
            </g>
          ))}
        </>
      );
  }
}

function Plan() {
  return (
    <g fill="none" strokeLinecap="square">
      <g stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1">
        {Array.from({ length: 19 }, (_, i) => (
          <line key={`v${i}`} x1={40 * (i + 1)} y1={0} x2={40 * (i + 1)} y2={600} />
        ))}
        {Array.from({ length: 14 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={40 * (i + 1)} x2={800} y2={40 * (i + 1)} />
        ))}
      </g>
      <g stroke="#ffffff" strokeOpacity="0.72" strokeWidth="2">
        <path d="M160 120 H560 V280 H640 V440 H160 Z" />
        <path d="M160 280 H360 M360 120 V360 M360 360 H640 M480 360 V440 M260 280 V440" />
      </g>
      <g stroke={GOLD} strokeWidth="2">
        <path d="M120 480 H680 M120 472 V488 M680 472 V488" />
        <path d="M100 120 V440 M92 120 H108 M92 440 H108" />
        <circle cx={460} cy={200} r={44} />
        <path d="M460 140 V260 M400 200 H520" strokeWidth="1.25" />
        <path d="M360 300 A60 60 0 0 1 420 360" strokeWidth="1.5" />
      </g>
    </g>
  );
}

type Props = { variant: ArtVariant; className?: string; title?: string };

/**
 * Brand illustration used wherever photography has not yet been supplied.
 * Drawn in the logo's own vocabulary: navy prisms, gold edge lines.
 */
export function ArchitecturalArt({ variant, className = "", title }: Props) {
  const id = useId();
  const dark = variant === "plan";
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dark ? "#0f2a5c" : "#eef0f4"} />
          <stop offset="1" stopColor={dark ? NAVY_DEEP : "#f8f6f1"} />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${id}-sky)`} />
      {dark ? (
        <Plan />
      ) : (
        <>
          <g stroke={NAVY} strokeOpacity="0.06" strokeWidth="1">
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1={80 * (i + 1)} y1={0} x2={80 * (i + 1)} y2={BASE} />
            ))}
          </g>
          <Scene variant={variant} />
          <polygon points={`40,${BASE} 150,${BASE - 14} 150,${BASE}`} fill={NAVY} />
          <polygon points={`760,${BASE} 650,${BASE - 14} 650,${BASE}`} fill={NAVY} />
          <rect x="0" y={BASE} width="800" height={600 - BASE} fill="#f1eee7" />
          <line x1="40" y1={BASE} x2="760" y2={BASE} stroke={NAVY} strokeWidth="2.5" />
          <line x1="120" y1={BASE + 34} x2="680" y2={BASE + 34} stroke={GOLD} strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}
