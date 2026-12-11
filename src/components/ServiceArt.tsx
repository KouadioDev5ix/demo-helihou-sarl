"use client";

import { motion, type Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, amount: 0.4 } as const;
const pts = (list: number[][]) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

const drop: Variants = {
  hidden: { opacity: 0, y: -46 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease, delay: 0.1 + i * 0.13 },
  }),
};

/* ---------- Coupe d'une chaussée, couche par couche ---------- */
const CX = 215;
const HW = 200;
const HD = 62;
const THICK = 20;

// De la couche la plus profonde à la surface
const layers = [
  { label: "Plateforme", y: 222, top: "#b8693a", left: "#8f4d28", right: "#a35a30" },
  { label: "Fondation", y: 172, top: "#d9a765", left: "#b08044", right: "#c49253" },
  { label: "Base", y: 122, top: "#aab4c0", left: "#7f8a97", right: "#949eab" },
  { label: "Revêtement", y: 72, top: "#3b4350", left: "#20252e", right: "#2b313c" },
];

function Slab({ y, top, left, right }: (typeof layers)[number]) {
  const l = [CX - HW, y];
  const t = [CX, y - HD];
  const r = [CX + HW, y];
  const b = [CX, y + HD];
  const down = ([x, yy]: number[]) => [x, yy + THICK];
  return (
    <>
      <polygon points={pts([l, b, down(b), down(l)])} fill={left} />
      <polygon points={pts([b, r, down(r), down(b)])} fill={right} />
      <polygon points={pts([l, t, r, b])} fill={top} />
    </>
  );
}

/** Ligne parallèle à la chaussée, à la fraction t de sa largeur. */
function lane(y: number, t: number) {
  return { x1: CX - HW + HW * t, y1: y + HD * t, x2: CX + HW * t, y2: y - HD + HD * t };
}

export function RoadArt() {
  const surface = layers[3];
  return (
    <div className="relative w-full" role="img" aria-label="Coupe d'une chaussée : plateforme, fondation, base et revêtement">
      <motion.svg viewBox="0 0 600 310" className="block w-full" initial="hidden" whileInView="show" viewport={viewport} aria-hidden="true">
        {layers.map((layer, i) => (
          <motion.g key={layer.label} variants={drop} custom={i}>
            <Slab {...layer} />
            {layer === surface && (
              <>
                <line {...lane(surface.y, 0.1)} stroke="#fff" strokeWidth="3" />
                <line {...lane(surface.y, 0.9)} stroke="#fff" strokeWidth="3" />
                <line {...lane(surface.y, 0.5)} stroke="#ffc61a" strokeWidth="5" strokeDasharray="24 17" />
              </>
            )}
            <line x1={CX + HW + 6} x2={CX + HW + 42} y1={layer.y + 10} y2={layer.y + 10} stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" />
          </motion.g>
        ))}
      </motion.svg>
      {layers.map((layer) => (
        <span
          key={layer.label}
          className="absolute -translate-y-1/2 text-xs font-semibold text-white sm:text-sm"
          style={{ left: "77.5%", top: `${(((layer.y + 10) / 310) * 100).toFixed(2)}%` }}
        >
          {layer.label}
        </span>
      ))}
    </div>
  );
}

/* ---------- Ligne de poteaux qui s'éloigne ---------- */
const poles = [
  { x: 92, base: 296, h: 262 },
  { x: 222, base: 274, h: 190 },
  { x: 312, base: 259, h: 139 },
  { x: 374, base: 249, h: 104 },
  { x: 418, base: 242, h: 79 },
];
const armY = (p: (typeof poles)[number]) => p.base - p.h * 0.92;
const anchors = [-0.2, 0, 0.2];

export function PolesArt() {
  return (
    <motion.svg
      viewBox="0 0 460 310"
      preserveAspectRatio="xMidYMax slice"
      className="block h-full w-full"
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      role="img"
      aria-label="Ligne de poteaux en béton portant des câbles"
    >
      <polygon points="0,310 0,300 460,232 460,310" fill="#eaa900" />
      {anchors.map((a) =>
        poles.map((p, i) => {
          const prev = poles[i - 1] ?? { x: -110, base: 330, h: 360 };
          const x1 = prev.x + a * prev.h;
          const x2 = p.x + a * p.h;
          const y1 = armY(prev) - prev.h * 0.035;
          const y2 = armY(p) - p.h * 0.035;
          const sag = (y1 + y2) / 2 + p.h * 0.13;
          return (
            <motion.path
              key={`${a}-${i}`}
              d={`M${x1.toFixed(1)} ${y1.toFixed(1)}Q${((x1 + x2) / 2).toFixed(1)} ${sag.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`}
              fill="none"
              stroke="#061c3c"
              strokeWidth={(0.8 + p.h / 260).toFixed(2)}
              variants={{
                hidden: { pathLength: 0, opacity: 0 },
                show: { pathLength: 1, opacity: 1, transition: { duration: 0.5, ease: "easeInOut", delay: 0.7 + i * 0.22 } },
              }}
            />
          );
        }),
      )}
      {[...poles].reverse().map((p) => {
        const i = poles.indexOf(p);
        const w = p.h * 0.062;
        const top = p.base - p.h;
        return (
          <motion.g
            key={p.x}
            variants={{
              hidden: { opacity: 0, y: 60 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: i * 0.11 } },
            }}
          >
            <polygon
              points={pts([
                [p.x - w * 0.36, top],
                [p.x + w * 0.36, top],
                [p.x + w * 0.6, p.base],
                [p.x - w * 0.6, p.base],
              ])}
              fill="#0a336a"
            />
            {/* Évidements du poteau béton */}
            {Array.from({ length: 9 }).map((_, k) => (
              <rect
                key={k}
                x={(p.x - w * 0.17).toFixed(1)}
                y={(top + p.h * (0.17 + k * 0.085)).toFixed(1)}
                width={(w * 0.34).toFixed(1)}
                height={(p.h * 0.05).toFixed(1)}
                fill="#ffc61a"
              />
            ))}
            <rect x={(p.x - p.h * 0.23).toFixed(1)} y={armY(p).toFixed(1)} width={(p.h * 0.46).toFixed(1)} height={(p.h * 0.026).toFixed(1)} fill="#061c3c" />
            {anchors.map((a) => (
              <rect
                key={a}
                x={(p.x + a * p.h - p.h * 0.011).toFixed(1)}
                y={(armY(p) - p.h * 0.037).toFixed(1)}
                width={(p.h * 0.022).toFixed(1)}
                height={(p.h * 0.04).toFixed(1)}
                fill="#061c3c"
              />
            ))}
          </motion.g>
        );
      })}
    </motion.svg>
  );
}

/* ---------- Mur de parpaings en cours de montage ---------- */
const L = 80;
const D = 40;
const H = 38;
const iso = (x: number, y: number, z: number) => [(x - y) * 0.866, (x + y) * 0.5 - z];

const blocks = [0, 1, 2].flatMap((row) =>
  Array.from({ length: 4 - row }, (_, i) => ({ x: i * L + row * (L / 2), z: row * H })),
);

function Block({ x, z }: { x: number; z: number }) {
  const t = z + H;
  const hole = (from: number) =>
    pts([iso(x + from, 9, t), iso(x + from + 27, 9, t), iso(x + from + 27, D - 9, t), iso(x + from, D - 9, t)]);
  return (
    <g stroke="#6d7885" strokeWidth="0.8" strokeLinejoin="round">
      <polygon points={pts([iso(x, D, z), iso(x + L, D, z), iso(x + L, D, t), iso(x, D, t)])} fill="#b9c2cc" />
      <polygon points={pts([iso(x + L, 0, z), iso(x + L, D, z), iso(x + L, D, t), iso(x + L, 0, t)])} fill="#929daa" />
      <polygon points={pts([iso(x, 0, t), iso(x + L, 0, t), iso(x + L, D, t), iso(x, D, t)])} fill="#e3e8ed" />
      <polygon points={hole(9)} fill="#4d5865" />
      <polygon points={hole(44)} fill="#4d5865" />
    </g>
  );
}

export function BlocksArt() {
  return (
    <motion.svg
      viewBox="-60 -84 360 284"
      className="block h-full w-full"
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      role="img"
      aria-label="Mur de parpaings creux en cours de montage"
    >
      <polygon points={pts([iso(-14, -14, 0), iso(4 * L + 14, -14, 0), iso(4 * L + 14, D + 14, 0), iso(-14, D + 14, 0)])} fill="#a9c4ec" />
      {blocks.map((b, i) => (
        <motion.g key={i} variants={drop} custom={i}>
          <Block {...b} />
        </motion.g>
      ))}
    </motion.svg>
  );
}
