import { useId, type CSSProperties, type ReactNode } from "react";
import type { Motion } from "@/components/site/use-hover-motion";
import { cn } from "@/lib/utils";

/** Small isometric renderer: every illustration is a list of boxes on a grid. */
type Face = string | [string, string];
type Tone = { top: Face; left: Face; right: Face };
type Box = { at: [number, number, number]; size: [number, number, number]; tone: Tone; motion?: Motion };

const wave = (lift: number, phase = 0, period = 1.8): Motion => ({ kind: "wave", lift, period, phase });

const UNIT = 17;
const COS = 0.866;

function project(x: number, y: number, z: number) {
  const sx = 150 + (x - y) * COS * UNIT;
  const sy = 120 + ((x + y) * 0.5 - z) * UNIT;
  return `${sx.toFixed(1)},${sy.toFixed(1)}`;
}

/* A solid face, or a top-to-bottom light falloff between two colours */
function Shape({ points, face }: { points: string[]; face: Face }) {
  const id = useId();
  if (typeof face === "string") return <polygon points={points.join(" ")} fill={face} />;
  return (
    <>
      <linearGradient id={id} x1="0" y1="0" x2="0.55" y2="1">
        <stop offset="0" stopColor={face[0]} />
        <stop offset="1" stopColor={face[1]} />
      </linearGradient>
      <polygon points={points.join(" ")} fill={`url(#${id})`} />
    </>
  );
}

function IsoBox({ box, delay }: { box: Box; delay: number }) {
  const [x, y, z] = box.at;
  const [w, d, h] = box.size;
  const top = [project(x, y, z + h), project(x + w, y, z + h), project(x + w, y + d, z + h), project(x, y + d, z + h)];
  const left = [project(x, y + d, z), project(x + w, y + d, z), project(x + w, y + d, z + h), project(x, y + d, z + h)];
  const right = [project(x + w, y, z), project(x + w, y + d, z), project(x + w, y + d, z + h), project(x + w, y, z + h)];
  return (
    <g className="iso-drop" style={{ animationDelay: `${delay}ms` }}>
      {/* hover motion sits on an inner group so it does not fight the drop-in transform */}
      <g data-motion={box.motion && JSON.stringify(box.motion)} style={box.motion?.kind === "pop" ? { opacity: 0 } : undefined}>
        <Shape points={left} face={box.tone.left} />
        <Shape points={right} face={box.tone.right} />
        <Shape points={top} face={box.tone.top} />
      </g>
    </g>
  );
}

const BLUE: Tone = { top: ["#f4f8ff", "#a9c6ff"], left: ["#5d9bff", "#0a3a9c"], right: ["#0b2a6b", "#020a22"] };
const RED: Tone = { top: ["#fff6ef", "#ffd2bd"], left: ["#ffc3a8", "#ff6a35"], right: ["#a82003", "#561001"] };
const DARK: Tone = { top: ["#63635e", "#474743"], left: ["#4a4a46", "#22221f"], right: ["#272724", "#121210"] };
const LIT: Tone = { top: "#ffffff", left: ["#f0f0e8", "#bcbcb2"], right: ["#a5a59c", "#6f6f68"] };

/* Digital wallet core: ledger volumes standing in a row, each a little fuller than the last */
const ledger: Box[] = [4.4, 5.6, 6.8].map(
  (height, i): Box => ({
    at: [-3.6 + (2 - i) * 0.5, 2.6 - i * 3, -3.6],
    size: [6.2, 1.1, height],
    tone: BLUE,
    motion: wave(18, (2 - i) * 0.16),
  })
).reverse();

/* Interbank transfer: two banks and the packets in flight between them */
const transfer: Box[] = [
  { at: [-4.4, 1.8, -3.4], size: [2.4, 2.4, 7.4], tone: RED, motion: wave(9) },
  ...[-1.6, -0.35, 0.9].map((x, i): Box => {
    /* every packet runs the same lane; the offsets are relative to where it rests */
    const offset = (gridX: number) => (gridX - x) * 2 * COS * UNIT;
    return {
      at: [x, -x - 0.7, 0.2],
      size: [0.7, 0.7, 0.7],
      tone: RED,
      motion: { kind: "travel", from: [offset(-2.25), 0], to: [offset(1.55), 0], period: 1.8, phase: i / 3 },
    };
  }),
  { at: [1.8, -4.4, -3.4], size: [2.4, 2.4, 5.4], tone: RED, motion: wave(9, 0.5) },
];

/* Sunlight on the floor; the sun sets while the card is hovered */
function Daylight() {
  return (
    <g>
      <g data-motion={JSON.stringify({ kind: "sink", drop: 70, fade: 0.55 })}>
        <circle cx="150" cy="52" r="21" fill="#fff0dc" />
      </g>
      <path d="M47 177L95 205L38 250L-10 222Z" fill="#ffb191" fillOpacity="0.55" />
      <path d="M213 177L253 200L200 250L160 227Z" fill="#ffb191" fillOpacity="0.55" />
    </g>
  );
}

/* E-wallet: a dim lattice of accounts; the transactions that settle light up */
const SLOTS = [0, 1, 2, 3];
const slot = (i: number) => i * 2.05 - 3.5;
const lattice: Box[] = [-1.9, 0.5]
  .flatMap((z) => SLOTS.flatMap((i) => SLOTS.map((j): Box => ({ at: [slot(i), slot(j), z], size: [0.85, 0.85, 0.85], tone: DARK }))))
  /* paint back to front, lower layer first */
  .sort((a, b) => a.at[2] - b.at[2] || a.at[0] + a.at[1] - (b.at[0] + b.at[1]));
const settled: Box[] = [
  [0, 1],
  [1, 3],
  [2, 0],
  [1, 1],
  [3, 2],
  [2, 2],
  [3, 0],
].map(([i, j], n): Box => ({ at: [slot(i), slot(j), 0.5], size: [0.85, 0.85, 0.85], tone: LIT, motion: { kind: "pop", delay: n * 0.1 } }));

function Wires() {
  const centre = 0.42;
  return (
    <g stroke="#4c4c47" strokeWidth="0.8">
      {[-1.5, 0.9].flatMap((z) =>
        SLOTS.flatMap((i) => [
          <path key={`x${z}${i}`} d={`M${project(slot(0) + centre, slot(i) + centre, z)}L${project(slot(3) + centre, slot(i) + centre, z)}`} />,
          <path key={`y${z}${i}`} d={`M${project(slot(i) + centre, slot(0) + centre, z)}L${project(slot(i) + centre, slot(3) + centre, z)}`} />,
        ])
      )}
      {SLOTS.flatMap((i) =>
        SLOTS.map((j) => <path key={`z${i}${j}`} d={`M${project(slot(i) + centre, slot(j) + centre, -1.5)}L${project(slot(i) + centre, slot(j) + centre, 0.9)}`} />)
      )}
    </g>
  );
}

/* A flat event block drawn straight in screen space, used by the stream diagram */
type Block = { top: string; front: string; side: string };
const QUIET: Block = { top: "#68703c", front: "#3f4622", side: "#262b12" };
const BRIGHT: Block = { top: "#ffffff", front: "#eceed9", side: "#b9bd95" };

function Slab({ x, y, w, h = 9, tone }: { x: number; y: number; w: number; h?: number; tone: Block }) {
  return (
    <>
      <path d={`M${x} ${y}h${w}v${h}h${-w}z`} fill={tone.front} />
      <path d={`M${x} ${y}l6 -5h${w}l-6 5z`} fill={tone.top} />
      <path d={`M${x + w} ${y}l6 -5v${h}l-6 5z`} fill={tone.side} />
    </>
  );
}

/* Event lanes above and below the pipeline; each repeats every LANE_SPAN so it can scroll forever */
const LANE_SPAN = 150;
const LANES = [
  { y: -22, speed: 38, blocks: [[10, 26], [84, 14]] },
  { y: 14, speed: -46, blocks: [[6, 14], [52, 36]] },
  { y: 50, speed: 30, blocks: [[30, 20], [104, 20]] },
  { y: 194, speed: -34, blocks: [[18, 34], [96, 12]] },
  { y: 230, speed: 50, blocks: [[0, 18], [70, 30]] },
  { y: 264, speed: -28, blocks: [[40, 24], [112, 18]] },
];
const SERVICES = [86, 122, 158];

/* AI context engine: change events leave the core, pass through the engine and fan out to services */
function Pipeline() {
  return (
    <g>
      {LANES.map((lane) => (
        <g key={lane.y}>
          <line x1="-300" x2="600" y1={lane.y + 22} y2={lane.y + 22} stroke="#ffffff" strokeOpacity="0.14" />
          <line x1="-300" x2="600" y1={lane.y + 4} y2={lane.y + 4} stroke="#3f4622" />
          <g data-motion={JSON.stringify({ kind: "scroll", speed: lane.speed, span: LANE_SPAN })}>
            {[-3, -2, -1, 0, 1, 2, 3].flatMap((n) =>
              lane.blocks.map(([x, w]) => <Slab key={`${n}-${x}`} x={n * LANE_SPAN + x} y={lane.y} w={w} tone={QUIET} />)
            )}
          </g>
        </g>
      ))}

      <g stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.2" fill="none" strokeDasharray="2 3" data-motion={JSON.stringify({ kind: "dash", speed: 26 })}>
        <path d="M62 127H122" />
        {SERVICES.map((y) => (
          <path key={y} d={`M166 127H190V${y + 5}H216`} />
        ))}
      </g>
      <Slab x={24} y={121} w={36} h={13} tone={BRIGHT} />
      {[0, 1, 2].map((i) => (
        <g key={i} data-motion={JSON.stringify({ kind: "travel", from: [-16 - i * 16, 0], to: [48 - i * 16, 0], period: 1.4, phase: i / 3 })}>
          <Slab x={72 + i * 16} y={124} w={6} h={6} tone={BRIGHT} />
        </g>
      ))}
      <g data-motion={JSON.stringify(wave(6))}>
        <Slab x={122} y={108} w={40} h={38} tone={BRIGHT} />
      </g>
      {SERVICES.map((y, i) => (
        <g key={y} data-motion={JSON.stringify(wave(5, 0.2 + i * 0.18))}>
          <Slab x={216} y={y} w={30} h={10} tone={BRIGHT} />
        </g>
      ))}
    </g>
  );
}

type Art = { surface: string; hoverSurface?: string; boxes: Box[]; viewBox: string; dim?: number; backdrop?: ReactNode; paper?: boolean };

export const ART: Art[] = [
  { surface: "#006aff", boxes: ledger, viewBox: "20 -24 256 280", paper: true },
  { surface: "#f53003", hoverSurface: "#8e1a0c", boxes: transfer, viewBox: "15 -2 270 244", backdrop: <Daylight /> },
  { surface: "#11110f", boxes: [...lattice, ...settled], viewBox: "28 -2 244 244", dim: 0.5, backdrop: <Wires /> },
  { surface: "#7f8649", boxes: [], viewBox: "14 4 248 248", backdrop: <Pipeline /> },
];

export function IsoScene({
  boxes,
  className,
  viewBox = "0 0 300 240",
  dim,
  backdrop,
}: {
  boxes: Box[];
  className?: string;
  viewBox?: string;
  /* how far the resting boxes fade while the popped ones show */
  dim?: number;
  backdrop?: ReactNode;
}) {
  const draw = (box: Box, i: number) => <IsoBox key={i} box={box} delay={Math.min(i * 45, 600)} />;
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid meet" className={cn("overflow-visible", className)} aria-hidden="true" focusable="false">
      {backdrop}
      <g data-motion={dim ? JSON.stringify({ kind: "dim", amount: dim }) : undefined}>
        {boxes.filter((box) => box.motion?.kind !== "pop").map(draw)}
      </g>
      {boxes.filter((box) => box.motion?.kind === "pop").map((box, i) => draw(box, i))}
    </svg>
  );
}

/* Drafting paper: wide ruling, with finer patches in two corners */
const RULE = (size: number): CSSProperties => ({
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
  backgroundSize: `${size}px ${size}px`,
});

export function DraftingPaper() {
  return (
    <>
      <span className="absolute inset-0" style={RULE(80)} />
      <span className="absolute right-0 top-0 h-20 w-20 opacity-70" style={RULE(10)} />
      <span className="absolute bottom-0 left-0 h-20 w-20 opacity-70" style={RULE(10)} />
    </>
  );
}

/* Printed-paper grain. A cached image tile, so animating underneath it stays cheap */
const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"
)}")`;

export function Grain() {
  return <span className="pointer-events-none absolute inset-0 opacity-60 mix-blend-overlay" style={{ backgroundImage: NOISE }} />;
}
