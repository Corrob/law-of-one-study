import type { ReactNode } from "react";

/**
 * Code-drawn card art for the Mind cycle. Each drawing uses only the symbols
 * Ra attests for that card (see the symbolism tables in docs/archetypes/),
 * reduced to flat line shapes that follow the theme through currentColor.
 */

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Bird({ x, y, size = 7 }: { x: number; y: number; size?: number }) {
  return (
    <path
      d={`M${x - size} ${y - size / 2} Q${x - size / 2} ${y - size} ${x} ${y} Q${x + size / 2} ${y - size} ${x + size} ${y - size / 2}`}
      {...STROKE}
    />
  );
}

function Seated({ x, y }: { x: number; y: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={7} {...STROKE} />
      <path d={`M${x} ${y + 7} L${x - 14} ${y + 40} L${x + 14} ${y + 40} Z`} {...STROKE} />
    </>
  );
}

function MatrixOfMind() {
  return (
    <>
      <circle cx={50} cy={42} r={7} {...STROKE} />
      <path d="M50 49 L50 84 M50 84 L40 106 M50 84 L60 106" {...STROKE} />
      <path d="M50 58 L74 40 M50 60 L34 72" {...STROKE} />
      <circle cx={82} cy={33} r={8} fill="currentColor" fillOpacity={0.25} stroke="currentColor" strokeWidth={2} />
      <Bird x={34} y={24} />
    </>
  );
}

function PotentiatorOfMind() {
  return (
    <>
      <rect x={22} y={26} width={12} height={80} fill="currentColor" fillOpacity={0.7} stroke="currentColor" strokeWidth={2} />
      <rect x={86} y={26} width={12} height={80} {...STROKE} />
      <Seated x={60} y={48} />
      <rect x={46} y={88} width={28} height={18} {...STROKE} />
      <rect x={54} y={72} width={12} height={9} {...STROKE} />
      <path d="M38 44 Q49 38 60 44 T82 44" {...STROKE} strokeDasharray="1 5" />
    </>
  );
}

function CatalystOfMind() {
  return (
    <>
      <circle cx={52} cy={46} r={7} {...STROKE} />
      <path d="M45 44 L40 46 L45 48" {...STROKE} />
      <path d="M52 53 L38 90 L66 90 Z" {...STROKE} />
      <path d="M32 90 L72 90 L72 106 L32 106 Z" {...STROKE} />
      <Bird x={86} y={60} size={8} />
      <path d="M92 20 A22 22 0 0 0 70 20" {...STROKE} />
      <path d="M81 26 L81 34 M70 28 L66 35 M92 28 L96 35" {...STROKE} />
    </>
  );
}

function ExperienceOfMind() {
  return (
    <>
      <circle cx={56} cy={34} r={7} {...STROKE} />
      <path d="M56 41 L56 68 L76 68 L76 90" {...STROKE} />
      <path d="M56 50 L42 62 M56 50 L72 56" {...STROKE} />
      <rect x={40} y={68} width={26} height={38} fill="currentColor" fillOpacity={0.7} stroke="currentColor" strokeWidth={2} />
      <path d="M86 106 L86 92 L90 86 L94 92 L98 86 L102 92 L102 106 Z" {...STROKE} />
    </>
  );
}

function SignificatorOfMind() {
  return (
    <>
      <path d="M60 22 Q44 10 26 20 M60 22 Q76 10 94 20" {...STROKE} />
      <rect x={38} y={30} width={44} height={52} {...STROKE} />
      <circle cx={60} cy={44} r={6} {...STROKE} />
      <path d="M60 50 L60 72 M60 56 L48 62 M60 56 L72 50" {...STROKE} />
      <circle cx={42} cy={94} r={5} fill="currentColor" fillOpacity={0.7} stroke="currentColor" strokeWidth={2} />
      <path d="M42 99 L42 110" {...STROKE} />
      <circle cx={78} cy={94} r={5} {...STROKE} />
      <path d="M78 99 L78 110" {...STROKE} />
    </>
  );
}

const ART: Record<string, () => ReactNode> = {
  "matrix-mind": MatrixOfMind,
  "potentiator-mind": PotentiatorOfMind,
  "catalyst-mind": CatalystOfMind,
  "experience-mind": ExperienceOfMind,
  "significator-mind": SignificatorOfMind,
};

interface CardArtProps {
  archetypeId: string;
  className?: string;
}

export function CardArt({ archetypeId, className }: CardArtProps) {
  const Drawing = ART[archetypeId];
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {Drawing ? <Drawing /> : <circle cx={60} cy={60} r={20} {...STROKE} />}
    </svg>
  );
}
