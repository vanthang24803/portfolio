import { useId, type ReactNode } from "react";
import type { Motion } from "@/components/site/use-hover-motion";

/* Line-hatched isometric volumes: every face is ruled along its own direction */
const BASE = "#004cff";
const UNIT = 13;

function point(x: number, y: number, z: number) {
  return `${((x - y) * 0.866 * UNIT).toFixed(1)},${(((x + y) * 0.5 - z) * UNIT).toFixed(1)}`;
}

type Ids = { top: string; front: string; side: string };

function Rules({ id, angle, opacity }: { id: string; angle: number; opacity: number }) {
  return (
    <pattern id={id} width="8" height="3.4" patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
      <path d="M0 0.5H8" stroke="#ffffff" strokeOpacity={opacity} strokeWidth="0.9" />
    </pattern>
  );
}

/* A face is painted solid first so it hides whatever stands behind it */
function Face({ d, fill }: { d: string; fill: string }) {
  return (
    <>
      <path d={d} fill={BASE} />
      <path d={d} fill={`url(#${fill})`} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="0.7" strokeLinejoin="round" />
    </>
  );
}

type Volume = { at: [number, number, number]; size: [number, number, number]; motion?: Motion };

function Box({ volume, ids }: { volume: Volume; ids: Ids }) {
  const [x, y, z] = volume.at;
  const [w, d, h] = volume.size;
  const quad = (...p: [number, number, number][]) => `M${p.map((c) => point(...c)).join("L")}Z`;
  return (
    <g data-motion={volume.motion && JSON.stringify(volume.motion)}>
      <Face d={quad([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={ids.front} />
      <Face d={quad([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={ids.side} />
      <Face d={quad([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={ids.top} />
    </g>
  );
}

function Disc({ y, ids, motion }: { y: number; ids: Ids; motion: Motion }) {
  const rx = 54;
  const ry = 27;
  const depth = 19;
  return (
    <g data-motion={JSON.stringify(motion)}>
      <Face d={`M${-rx} ${y}v${depth}a${rx} ${ry} 0 0 0 ${rx * 2} 0v${-depth}a${rx} ${ry} 0 0 1 ${-rx * 2} 0z`} fill={ids.side} />
      <Face d={`M${-rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0z`} fill={ids.top} />
    </g>
  );
}

const wave = (lift: number, phase: number): Motion => ({ kind: "wave", lift, period: 1.8, phase });
const slide = (reach: number, phase: number): Motion => ({ kind: "glide", x: reach * 0.866, y: reach * 0.5, period: 2, phase });

/* Concurrency: lanes of work running side by side, listed back to front */
const lanes: Volume[] = [
  { at: [-5, -4.2, -1], size: [7.5, 1.6, 3.6], motion: slide(16, 0) },
  { at: [-2.6, -1.8, -1], size: [7.5, 1.6, 2.8], motion: slide(22, 0.18) },
  { at: [-4.4, 0.6, -1], size: [7.5, 1.6, 2], motion: slide(18, 0.36) },
  { at: [-2, 3, -1], size: [7.5, 1.6, 1.2], motion: slide(24, 0.54) },
];

/* Monthly users: a crowd of columns that keeps getting taller toward the back */
const crowd: Volume[] = [0, 1, 2, 3].flatMap((i) =>
  [0, 1, 2, 3].map((j): Volume => ({
    at: [i * 2.1 - 4, j * 2.1 - 4, -3],
    size: [1.5, 1.5, 1 + (6 - i - j) * 0.85 + ((i * 3 + j) % 2) * 0.5],
    motion: wave(10, (i + j) * 0.1),
  }))
);

function Scene({ children }: { children: (ids: Ids) => ReactNode }) {
  const prefix = useId();
  const ids = { top: `${prefix}top`, front: `${prefix}front`, side: `${prefix}side` };
  return (
    <svg viewBox="-110 -92 220 184" preserveAspectRatio="xMidYMid meet" className="size-full overflow-visible" aria-hidden="true" focusable="false">
      <Rules id={ids.top} angle={-30} opacity={0.75} />
      <Rules id={ids.front} angle={30} opacity={0.42} />
      <Rules id={ids.side} angle={90} opacity={0.55} />
      {children(ids)}
    </svg>
  );
}

export const RESULT_ART = [
  <Scene key="lanes">{(ids) => lanes.map((v, i) => <Box key={i} volume={v} ids={ids} />)}</Scene>,
  <Scene key="crowd">{(ids) => crowd.map((v, i) => <Box key={i} volume={v} ids={ids} />)}</Scene>,
  /* Database load: platters drawn bottom up, the cached one floating above */
  <Scene key="database">
    {(ids) => (
      <>
        <Disc y={40} ids={ids} motion={wave(4, 0)} />
        <Disc y={9} ids={ids} motion={wave(9, 0.14)} />
        <Disc y={-44} ids={ids} motion={wave(18, 0.3)} />
      </>
    )}
  </Scene>,
];
