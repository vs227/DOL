"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ArrowRight } from "lucide-react";
import { brandConfig } from "@/config/brand";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const HERO_IMG = "/images/hero-spices.jpg";

const I = "#EDE7D6"; // ivory line
const G = "#D6AA48"; // turmeric gold
const BG = "#141614"; // warm charcoal

const dp = { className: "d", pathLength: 1 } as const;

const pt = (cx: number, cy: number, r: number, deg: number) => ({
  x: cx + r * Math.cos((deg * Math.PI) / 180),
  y: cy - r * Math.sin((deg * Math.PI) / 180),
});

const wave = (y: number, amp: number, len: number, w: number) => {
  let d = `M${-len * 2} ${y}`;
  for (let x = -len * 2; x < w + len * 2; x += len) {
    d += ` q ${len / 4} ${-amp} ${len / 2} 0 t ${len / 2} 0`;
  }
  return d;
};

const Sacks = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path
      d={`M${x} ${y + 8} Q${x} ${y} ${x + 10} ${y} H${x + 70} Q${x + 80} ${y} ${x + 80} ${y + 8} V${y + 50} Q${x + 80} ${y + 58} ${x + 72} ${y + 58} H${x + 8} Q${x} ${y + 58} ${x} ${y + 50} Z`}
      fill={G}
      fillOpacity={0.14}
    />
    <path d={`M${x + 28} ${y + 1} H${x + 52}`} stroke={G} strokeWidth={3} />
    <path d={`M${x + 14} ${y + 22} Q${x + 40} ${y + 32} ${x + 66} ${y + 22}`} strokeOpacity={0.35} />
  </g>
);

const FARM_ROWS = [
  { y: 470, s: 0.56, xs: [140, 300, 460, 620, 780, 940, 1100] },
  { y: 505, s: 0.78, xs: [210, 390, 570, 750, 930] },
  { y: 548, s: 1, xs: [110, 310, 510, 710, 910, 1100] },
];
const LEAVES = [
  { lean: -62, h: 150, w: 16 },
  { lean: -28, h: 190, w: 18 },
  { lean: 0, h: 215, w: 20 },
  { lean: 30, h: 185, w: 18 },
  { lean: 64, h: 148, w: 16 },
];
const leafPath = (x: number, y: number, h: number, lean: number, w: number) => {
  const mx = x + lean * 0.5;
  const my = y - h * 0.55;
  return `M${x} ${y} Q${mx - w} ${my} ${x + lean} ${y - h} Q${mx + w} ${my} ${x} ${y}Z`;
};
const FARM = FARM_ROWS.flatMap((row, r) =>
  row.xs.flatMap((x, p) =>
    LEAVES.map((l, li) => ({
      key: `${r}-${p}-${li}`,
      d: leafPath(x, row.y, l.h * row.s, l.lean * row.s, l.w * row.s),
    }))
  )
);

function SceneFarm() {
  return (
    <>
      <g className="s1-sun">
        <circle cx={900} cy={300} r={130} fill={G} fillOpacity={0.09} stroke="none" />
        <circle cx={900} cy={300} r={64} fill={G} fillOpacity={0.92} stroke="none" />
      </g>
      <path
        {...dp}
        d="M0 462 C 200 428 380 438 560 460 S 900 438 1200 454 V 600 H0 Z"
        fill={BG}
        strokeOpacity={0.5}
      />
      {FARM_ROWS.map((r) => (
        <path key={r.y} {...dp} d={`M0 ${r.y} H1200`} strokeOpacity={0.14} />
      ))}
      {FARM.map((l) => (
        <path
          key={l.key}
          className="s1-leaf"
          d={l.d}
          fill={G}
          fillOpacity={0.16}
          stroke={G}
          strokeWidth={1.2}
          strokeOpacity={0.9}
        />
      ))}
    </>
  );
}

const Rhizome = ({ x, y, a, cls }: { x: number; y: number; a: number; cls?: string }) => (
  <ellipse
    className={cls}
    cx={x}
    cy={y}
    rx={26}
    ry={9}
    transform={`rotate(${a} ${x} ${y})`}
    fill={G}
    stroke="none"
  />
);

function SceneCuring() {
  return (
    <>
      <path {...dp} d="M60 548 H1140" strokeOpacity={0.25} />
      <path {...dp} d="M290 300 H550 C550 410 500 480 420 480 C340 480 290 410 290 300Z" fill={G} fillOpacity={0.07} />
      <ellipse {...dp} cx={420} cy={300} rx={130} ry={20} />
      <Rhizome x={365} y={298} a={-12} />
      <Rhizome x={415} y={306} a={8} />
      <Rhizome x={470} y={298} a={-6} />
      <path {...dp} d="M330 548 L510 534 M345 534 L500 548" strokeWidth={2.2} />
      <g>
        <path className="s2-flame" d="M372 536 C362 508 388 500 382 478 C404 498 418 514 404 536Z" fill={G} fillOpacity={0.85} stroke="none" />
        <path className="s2-flame" d="M412 536 C402 506 430 498 424 470 C448 494 458 516 444 536Z" fill={G} fillOpacity={0.7} stroke="none" />
        <path className="s2-flame" d="M446 536 C440 516 456 510 454 494 C468 508 474 524 466 536Z" fill={G} fillOpacity={0.6} stroke="none" />
      </g>
      {[380, 425, 470].map((x, i) => (
        <path
          key={x}
          className="s2-steam"
          d={`M${x} 270 C ${x - 22} 240 ${x + 22} 218 ${x} 188 C ${x - 14} 164 ${x + 12} 148 ${x + 2} 120`}
          strokeDasharray="6 12"
          strokeOpacity={0.5 - i * 0.08}
        />
      ))}

      <path id="s2-arc" d="M470 290 Q 690 110 880 300" stroke="none" fill="none" />
      <Rhizome x={470} y={290} a={0} cls="s2-fly" />
      <Rhizome x={470} y={290} a={0} cls="s2-fly" />
      <Rhizome x={470} y={290} a={0} cls="s2-fly" />
      <Rhizome x={470} y={290} a={0} cls="s2-fly" />

      <path {...dp} d="M815 470 L785 548 M985 470 L1015 548" />
      <g className="s2-drum">
        <circle {...dp} cx={900} cy={390} r={96} />
        <circle {...dp} cx={900} cy={390} r={80} strokeOpacity={0.35} />
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const p1 = pt(900, 390, 80, a);
          const p2 = pt(900, 390, 96, a);
          return <line key={a} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} />;
        })}
        {[
          [868, 372, 30],
          [925, 360, -20],
          [900, 418, 70],
          [858, 420, -40],
          [940, 410, 10],
        ].map(([x, y, a], i) => (
          <ellipse
            key={i}
            className="s2-fing"
            cx={x}
            cy={y}
            rx={22}
            ry={8}
            transform={`rotate(${a} ${x} ${y})`}
            fill={G}
            fillOpacity={0.5}
            stroke="none"
          />
        ))}
      </g>
    </>
  );
}

function SceneLab() {
  const tubes = [570, 640, 710, 780];
  const levels = [60, 100, 78, 118];
  return (
    <>
      <path {...dp} d="M120 500 H1080" strokeOpacity={0.3} />
      <path className="s3-liquid" d="M263 400 H397 L430 470 C438 486 428 500 410 500 H250 C232 500 222 486 230 470 Z" fill={G} fillOpacity={0.55} stroke="none" />
      <path {...dp} d="M300 220 H360 V320 L430 470 C438 486 428 500 410 500 H250 C232 500 222 486 230 470 L300 320 Z" />
      <path {...dp} d="M290 220 H370" strokeWidth={2.4} />
      {[
        [300, 430, 5],
        [335, 440, 7],
        [360, 425, 4],
        [318, 410, 3],
      ].map(([x, y, r], i) => (
        <circle key={i} className="s3-bubble" cx={x} cy={y} r={r} strokeOpacity={0.7} />
      ))}
      {tubes.map((x, i) => (
        <path
          key={`l${x}`}
          className="s3-tube"
          d={`M${x + 2} ${430 - levels[i]} H${x + 42} V430 A20 20 0 0 1 ${x + 2} 430 Z`}
          fill={G}
          fillOpacity={0.5 + i * 0.1}
          stroke="none"
        />
      ))}
      {tubes.map((x) => (
        <path key={`t${x}`} {...dp} d={`M${x} 300 V430 A22 22 0 0 0 ${x + 44} 430 V300`} />
      ))}
      <path {...dp} d="M545 500 V455 H825 V500" />
      <ellipse {...dp} cx={960} cy={490} rx={110} ry={20} />
      <path className="s3-mound" d="M880 488 Q960 410 1040 488 Q960 506 880 488Z" fill={G} fillOpacity={0.55} stroke="none" />
      <g className="s3-lens">
        <circle cx={960} cy={380} r={54} strokeWidth={2.4} />
        <circle cx={960} cy={380} r={44} strokeOpacity={0.25} />
        <path d="M998 418 L1046 468" strokeWidth={4} />
      </g>
      <circle className="chk s3-chk" cx={1040} cy={170} r={42} stroke={G} strokeWidth={2.4} pathLength={1} />
      <path className="chk s3-chk" d="M1020 172 L1036 188 L1062 152" stroke={G} strokeWidth={3.4} pathLength={1} />
    </>
  );
}

function SceneMill() {
  return (
    <>
      <path {...dp} d="M200 520 H1000" strokeOpacity={0.3} />
      {[
        [560, 80, -20],
        [610, 60, 15],
        [660, 90, -5],
        [585, 40, 30],
      ].map(([x, y, a], i) => (
        <ellipse
          key={i}
          className="s4-fall"
          cx={x}
          cy={y}
          rx={24}
          ry={8}
          transform={`rotate(${a} ${x} ${y})`}
          fill={G}
          stroke="none"
        />
      ))}
      <path {...dp} d="M470 170 H730 L660 290 H540 Z" fill={G} fillOpacity={0.06} />
      <path {...dp} d="M520 290 H680 V470 H520 Z" />
      <path {...dp} d="M585 470 V500 H615 V470" />
      <g className="s4-gear">
        <circle {...dp} cx={600} cy={380} r={50} />
        <circle {...dp} cx={600} cy={380} r={14} />
        {Array.from({ length: 12 }, (_, k) => {
          const a = k * 30;
          const p1 = pt(600, 380, 50, a);
          const p2 = pt(600, 380, 64, a);
          return <line key={k} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} strokeWidth={5} strokeOpacity={0.9} />;
        })}
        {[0, 90, 180, 270].map((a) => {
          const p1 = pt(600, 380, 14, a);
          const p2 = pt(600, 380, 50, a);
          return <line key={a} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} strokeOpacity={0.4} />;
        })}
      </g>
      {[592, 600, 608, 596, 604].map((x, i) => (
        <circle key={i} className="s4-drop" cx={x} cy={506} r={2.6} fill={G} stroke="none" />
      ))}
      <path className="s4-pile" d="M450 520 Q600 400 750 520 Z" fill={G} fillOpacity={0.55} stroke={G} strokeOpacity={0.9} />
    </>
  );
}

function SceneCert() {
  const bars = [44, 78, 60, 104];
  return (
    <>
      <path {...dp} d="M160 500 H1040" strokeOpacity={0.3} />
      <path className="s5-fill" d="M212 340 H348 V450 Q348 468 330 468 H230 Q212 468 212 450Z" fill={G} fillOpacity={0.55} stroke="none" />
      <path {...dp} d="M228 262 H332 Q350 262 350 282 V450 Q350 470 330 470 H230 Q210 470 210 450 V282 Q210 262 228 262Z" />
      <path {...dp} d="M222 228 H338 V262 H222Z" />
      <path {...dp} d="M430 110 H730 V470 H430 Z" fill={BG} />
      <path {...dp} d="M690 110 V150 H730" strokeOpacity={0.6} />
      <path {...dp} d="M462 150 H610" strokeWidth={3} />
      <path {...dp} d="M462 196 H698 M462 224 H676 M462 252 H690" strokeOpacity={0.45} />
      {bars.map((h, i) => (
        <rect key={i} className="s5-bar" x={470 + i * 46} y={400 - h} width={28} height={h} fill={G} fillOpacity={0.55} stroke="none" />
      ))}
      <path {...dp} d="M462 402 H600" strokeOpacity={0.5} />
      <path {...dp} d="M790 400 A110 110 0 0 1 1010 400" strokeOpacity={0.55} />
      <path className="chk s5-zone" d="M971 316 A110 110 0 0 1 1006 371" stroke={G} strokeWidth={7} pathLength={1} />
      {[180, 150, 120, 90, 60, 30, 0].map((a) => {
        const p1 = pt(900, 400, 100, a);
        const p2 = pt(900, 400, 114, a);
        return <line key={a} className="s5-tick" x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} strokeOpacity={0.5} />;
      })}
      <g className="s5-needle">
        <line x1={900} y1={400} x2={900} y2={316} stroke={G} strokeWidth={3} />
        <circle cx={900} cy={400} r={8} fill={G} stroke="none" />
      </g>
      <circle className="chk s5-chk" cx={680} cy={420} r={44} stroke={G} strokeWidth={2.4} pathLength={1} />
      <path className="chk s5-chk" d="M659 420 L674 436 L702 402" stroke={G} strokeWidth={3.4} pathLength={1} />
    </>
  );
}

const SACKS = [
  { x: 545, y: 432 },
  { x: 645, y: 432 },
  { x: 745, y: 432 },
  { x: 845, y: 432 },
  { x: 945, y: 432 },
  { x: 595, y: 372 },
  { x: 695, y: 372 },
  { x: 795, y: 372 },
];

function SceneContainer() {
  return (
    <>
      <path {...dp} d="M0 520 H1200" strokeOpacity={0.3} />
      <path {...dp} d="M40 490 H520" strokeWidth={2.2} />
      <path {...dp} d="M40 506 H520" strokeOpacity={0.5} />
      {[70, 160, 250, 340, 430].map((x) => (
        <circle key={x} {...dp} cx={x} cy={506} r={10} />
      ))}
      <path {...dp} d="M520 250 H1120 V500 H520 Z" strokeWidth={2.2} />
      <path {...dp} d="M520 500 V520 M1120 500 V520 M520 250 L500 240 M1120 250 L1140 240" strokeOpacity={0.6} />
      {SACKS.map((s, i) => (
        <g key={i} className={`s6-sack ${s.y === 372 ? "s6-top" : ""}`}>
          <Sacks x={s.x} y={s.y} />
        </g>
      ))}
      <rect className="s6-door" x={520} y={250} width={600} height={250} fill={BG} stroke={I} strokeWidth={2.2} />
      {Array.from({ length: 19 }, (_, k) => (
        <path key={k} className="chk s6-corr" d={`M${550 + k * 30} 264 V486`} strokeOpacity={0.3} pathLength={1} />
      ))}
      <g className="s6-seal">
        <circle cx={1090} cy={375} r={16} stroke={G} strokeWidth={2.4} />
        <circle cx={1090} cy={375} r={5} fill={G} stroke="none" />
      </g>
    </>
  );
}

function Ship({ x, y, prefix, skip }: { x: number; y: number; prefix: string; skip?: number }) {
  const slots = Array.from({ length: 7 }, (_, k) => k);
  const boxes = slots.flatMap((k) => {
    const out: { k: number; layer: number }[] = [];
    if (k !== skip) out.push({ k, layer: 0 });
    if (k >= 1 && k <= 5) out.push({ k, layer: 1 });
    if (k === 2 || k === 3) out.push({ k, layer: 2 });
    return out;
  });
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`${prefix}-ship`}>
        {boxes.map(({ k, layer }) => {
          const bx = 20 + 80 * k;
          const by = -130 - 40 * layer;
          return (
            <g key={`${k}-${layer}`} className={`${prefix}-box`}>
              <rect x={bx} y={by} width={72} height={40} fill={G} fillOpacity={(k + layer) % 3 === 0 ? 0.24 : 0.07} strokeWidth={1.2} />
              {[18, 36, 54].map((o) => (
                <path key={o} d={`M${bx + o} ${by + 6} V${by + 34}`} strokeOpacity={0.35} />
              ))}
            </g>
          );
        })}
        <path {...dp} d="M0 -90 H700 L640 0 H60 Z" fill={BG} strokeWidth={2} />
        <path {...dp} d="M46 -22 H654" stroke={G} strokeOpacity={0.8} />
        <path {...dp} d="M612 -190 H690 V-90 H612 Z" fill={BG} />
        <path {...dp} d="M624 -168 H678 M624 -150 H678" strokeOpacity={0.5} />
        <path {...dp} d="M651 -190 V-234 M638 -214 H664" />
      </g>
    </g>
  );
}

function ScenePort() {
  return (
    <>
      <Ship x={430} y={520} prefix="s7" skip={6} />
      <path className="s7-front" d={`${wave(514, 6, 120, 1200)} V600 H-240 Z`} fill={BG} strokeOpacity={0.5} />
      <path className="s7-wave" d={wave(540, 7, 120, 1200)} strokeOpacity={0.3} />
      <path {...dp} d="M0 480 H335 V600 H0 Z" fill={BG} strokeOpacity={0.9} />
      <path {...dp} d="M60 480 V150 M240 480 V150 M60 150 H1010 M60 300 H240 M60 390 H240 M60 300 L240 390 M240 300 L60 390" strokeWidth={2.2} />
      <path {...dp} d="M60 150 L20 100 H240 L240 150" strokeOpacity={0.6} />
      <path {...dp} d="M100 150 L100 118 H180 V150" strokeOpacity={0.6} />
      <rect {...dp} x={250} y={440} width={72} height={40} fill={G} fillOpacity={0.1} />
      <rect {...dp} x={250} y={400} width={72} height={40} fill={G} fillOpacity={0.2} />
      <defs>
        <clipPath id="s7-clip">
          <rect x={0} y={150} width={1200} height={450} />
        </clipPath>
      </defs>
      <g clipPath="url(#s7-clip)">
        <g className="s7-hook">
          <path d="M186 -400 V440" strokeOpacity={0.7} />
          <path d="M150 440 L186 410 L222 440" strokeOpacity={0.7} />
          <rect x={150} y={440} width={72} height={40} fill={BG} stroke={I} strokeWidth={1.6} />
          <rect x={150} y={440} width={72} height={40} fill={G} fillOpacity={0.3} stroke="none" />
          {[18, 36, 54].map((o) => (
            <path key={o} d={`M${150 + o} 446 V474`} strokeOpacity={0.35} />
          ))}
        </g>
      </g>
    </>
  );
}

function SceneSea() {
  return (
    <>
      <g className="s8-moon">
        <circle cx={930} cy={170} r={92} fill={G} fillOpacity={0.08} stroke="none" />
        <circle cx={930} cy={170} r={50} fill={G} fillOpacity={0.9} stroke="none" />
      </g>
      {[
        [180, 120], [330, 200], [470, 100], [700, 140], [780, 250],
      ].map(([x, y], i) => (
        <circle key={i} className="s8-star" cx={x} cy={y} r={1.8} fill={I} stroke="none" fillOpacity={0.6} />
      ))}
      <path {...dp} d="M0 400 H1200" strokeOpacity={0.25} />
      <path className="s8-wave1" d={wave(430, 6, 120, 1200)} strokeOpacity={0.22} />
      <path className="s8-wave2" d={wave(452, 7, 120, 1200)} strokeOpacity={0.3} />
      <Ship x={250} y={470} prefix="s8" />
      <path className="s8-wave3" d={`${wave(474, 7, 120, 1200)} V600 H-240 Z`} fill={BG} strokeOpacity={0.55} />
      <path className="s8-wave4" d={wave(510, 8, 120, 1200)} strokeOpacity={0.35} />
      <path className="s8-route" d="M0 560 H1200" stroke={G} strokeDasharray="10 14" strokeOpacity={0.7} />
      {[[220, 90], [270, 68], [310, 100]].map(([x, y], i) => (
        <path key={i} className="s8-bird" d={`M${x} ${y} q 10 -10 20 0 q 10 -10 20 0`} strokeOpacity={0.6} />
      ))}
    </>
  );
}

const GLOBE = { cx: 600, cy: 300, r: 210 };
const ORIGIN = { x: 655, y: 335 };
const DESTS = [
  { x: 440, y: 210 }, { x: 560, y: 110 }, { x: 750, y: 185 },
  { x: 790, y: 330 }, { x: 480, y: 400 }, { x: 700, y: 450 },
];

function SceneGlobe() {
  return (
    <>
      <circle {...dp} cx={GLOBE.cx} cy={GLOBE.cy} r={GLOBE.r} strokeWidth={2} />
      {[-140, -70, 0, 70, 140].map((o) => (
        <ellipse key={o} {...dp} cx={GLOBE.cx} cy={GLOBE.cy + o} rx={Math.sqrt(GLOBE.r * GLOBE.r - o * o)} ry={16} strokeOpacity={0.22} />
      ))}
      {[60, 120, 170].map((rx) => (
        <ellipse key={rx} {...dp} cx={GLOBE.cx} cy={GLOBE.cy} rx={rx} ry={GLOBE.r} strokeOpacity={0.22} />
      ))}
      <path {...dp} d={`M${GLOBE.cx} ${GLOBE.cy - GLOBE.r} V${GLOBE.cy + GLOBE.r}`} strokeOpacity={0.22} />
      {DESTS.map((d, i) => {
        const cx = (ORIGIN.x + d.x) / 2;
        const cy = (ORIGIN.y + d.y) / 2 - 90;
        return <path key={i} id={`s9-arc-${i}`} className="s9-arc" d={`M${ORIGIN.x} ${ORIGIN.y} Q ${cx} ${cy} ${d.x} ${d.y}`} stroke={G} strokeWidth={1.8} strokeOpacity={0.9} pathLength={1} />;
      })}
      {DESTS.map((d, i) => (
        <g key={`p${i}`}>
          <circle className="s9-pulse" cx={d.x} cy={d.y} r={7} stroke={G} strokeOpacity={0.9} />
          <circle className="s9-pin" cx={d.x} cy={d.y} r={5.5} fill={G} stroke="none" />
          <circle className="s9-dot" cx={ORIGIN.x} cy={ORIGIN.y} r={3.4} fill={I} stroke="none" />
        </g>
      ))}
      <circle className="s9-pulse" cx={ORIGIN.x} cy={ORIGIN.y} r={9} stroke={G} />
      <circle className="s9-pin" cx={ORIGIN.x} cy={ORIGIN.y} r={8} fill={G} stroke="none" />
    </>
  );
}

const SCENES = [SceneFarm, SceneCuring, SceneLab, SceneMill, SceneCert, SceneContainer, ScenePort, SceneSea, SceneGlobe];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add({ always: "all", reduce: "(prefers-reduced-motion: reduce)" }, (context) => {
      if (context.conditions?.reduce) return;

      const stage = stageRef.current;
      if (!stage) return;
      const q = gsap.utils.selector(stage);

      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current.querySelectorAll(".hero-line"),
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.95, stagger: 0.12, ease: "power3.out", delay: 0.1 }
        );
      }

      if (imagesRef.current) {
        gsap.to(imagesRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      /* ---------- Live export journey animations ---------- */
      const STEP = 2.8;
      const FADE = 0.4;

      gsap.set(q(".live-scene"), { autoAlpha: 0 });
      gsap.set(q(".sc1"), { autoAlpha: 1 });
      gsap.set(q(".s1-leaf"), { transformOrigin: "50% 100%" });
      gsap.set(q(".s3-liquid, .s3-tube, .s3-mound"), { transformOrigin: "50% 100%" });
      gsap.set(q(".s4-pile"), { transformOrigin: "50% 100%" });
      gsap.set(q(".s5-bar, .s5-fill"), { transformOrigin: "50% 100%" });
      gsap.set(q(".s6-door"), { transformOrigin: "0% 50%" });
      gsap.set(q(".s6-seal"), { transformOrigin: "50% 50%" });
      gsap.set(q(".s9-pin"), { transformOrigin: "50% 50%" });

      const tl = gsap.timeline({ repeat: -1 });
      const T = (i: number) => i * STEP;

      const drawChk = (sel: string, at: number, dur = 0.35) =>
        tl.fromTo(
          q(sel),
          { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: dur, stagger: 0.06, ease: "power2.out" },
          at
        );

      for (let i = 0; i < 9; i++) {
        const at = T(i);
        const fadeOutAt = T(i) + STEP - FADE;
        tl.set(q(`.sc${i + 1}`), { autoAlpha: 1 }, at)
          .to(q(`.sc${i + 1}`), { autoAlpha: 0, duration: FADE, ease: "power1.inOut" }, fadeOutAt);
      }

      // 1. Farm
      tl.fromTo(q(".s1-sun"), { y: 140 }, { y: 0, duration: 1.2, ease: "power1.out" }, T(0))
        .fromTo(q(".s1-leaf"), { scaleY: 0 }, { scaleY: 1, duration: 0.8, stagger: 0.008, ease: "power2.out" }, T(0) + 0.15);

      // 2. Curing & polishing
      const arc = stage.querySelector("#s2-arc");
      const flies = q(".s2-fly");
      if (arc && flies.length) {
        tl.fromTo(
          flies,
          { opacity: 1 },
          {
            motionPath: {
              path: arc as SVGPathElement,
              align: arc as SVGPathElement,
              alignOrigin: [0.5, 0.5],
              autoRotate: true,
            },
            duration: 0.9,
            stagger: 0.14,
            ease: "none",
          },
          T(1) + 0.25
        ).to(flies, { opacity: 0, duration: 0.1, stagger: 0.14 }, T(1) + 1.05);
      }
      tl.fromTo(q(".s2-drum"), { rotation: 0 }, { rotation: 540, svgOrigin: "900 390", duration: 1.5, ease: "power1.inOut" }, T(1) + 0.2)
        .fromTo(q(".s2-fing"), { fillOpacity: 0.2 }, { fillOpacity: 1, duration: 0.9 }, T(1) + 0.6);

      // 3. Testing
      tl.fromTo(q(".s3-liquid"), { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: "power2.out" }, T(2) + 0.15)
        .fromTo(q(".s3-tube"), { scaleY: 0 }, { scaleY: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }, T(2) + 0.3)
        .fromTo(q(".s3-mound"), { scaleY: 0 }, { scaleY: 1, duration: 0.5 }, T(2) + 0.35)
        .fromTo(q(".s3-lens"), { x: -160 }, { x: 0, duration: 1.1, ease: "power1.inOut" }, T(2) + 0.2);
      drawChk(".s3-chk", T(2) + 1.25, 0.4);

      // 4. Milling
      tl.fromTo(q(".s4-fall"), { y: -40, opacity: 1 }, { y: 150, duration: 0.7, stagger: 0.15, ease: "power1.in" }, T(3) + 0.2)
        .to(q(".s4-fall"), { opacity: 0, duration: 0.1, stagger: 0.15 }, T(3) + 0.85)
        .fromTo(q(".s4-pile"), { scaleY: 0 }, { scaleY: 1, duration: 1.0, ease: "power1.out" }, T(3) + 0.6);

      // 5. Certificate
      tl.fromTo(q(".s5-fill"), { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: "power2.out" }, T(4) + 0.2)
        .fromTo(q(".s5-bar"), { scaleY: 0 }, { scaleY: 1, duration: 0.5, stagger: 0.09, ease: "power2.out" }, T(4) + 0.35)
        .fromTo(q(".s5-needle"), { rotation: -78, svgOrigin: "900 400" }, { rotation: 58, svgOrigin: "900 400", duration: 1.0, ease: "power2.inOut" }, T(4) + 0.45)
        .fromTo(q(".s5-tick"), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.04 }, T(4) + 0.25);
      drawChk(".s5-zone", T(4) + 1.1, 0.35);
      drawChk(".s5-chk", T(4) + 1.35, 0.35);

      // 6. Container
      tl.fromTo(q(".s6-sack"), { x: -620 }, { x: 0, duration: 0.6, stagger: 0.06, ease: "power2.out" }, T(5) + 0.15)
        .fromTo(q(".s6-top"), { y: 70 }, { y: 0, duration: 0.4, stagger: 0.06, ease: "power2.out" }, T(5) + 0.6)
        .fromTo(q(".s6-door"), { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power2.inOut" }, T(5) + 1.25)
        .fromTo(q(".s6-seal"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3 }, T(5) + 1.65);
      drawChk(".s6-corr", T(5) + 1.4, 0.3);

      // 7. Port loading
      tl.fromTo(q(".s7-hook"), { x: 0, y: 0 }, { y: -250, duration: 0.45, ease: "power1.inOut" }, T(6) + 0.2)
        .to(q(".s7-hook"), { x: 780, duration: 0.75, ease: "power1.inOut" }, T(6) + 0.65)
        .to(q(".s7-hook"), { y: -50, duration: 0.45, ease: "power1.inOut" }, T(6) + 1.4);

      // 8. At sea
      tl.fromTo(q(".s8-moon"), { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power1.out" }, T(7) + 0.1)
        .fromTo(q(".s8-star"), { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.08 }, T(7) + 0.3)
        .fromTo(q(".s8-ship"), { x: -90 }, { x: 70, duration: 2.0, ease: "none" }, T(7) + 0.1);

      // 9. Exported worldwide
      tl.fromTo(q(".s9-pin"), { scale: 0 }, { scale: 1, duration: 0.4, stagger: 0.06, ease: "back.out(2)" }, T(8) + 0.2)
        .fromTo(q(".s9-arc"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.08, ease: "power2.out" }, T(8) + 0.45);

      /* ---------- Ambient life ---------- */
      gsap.set(q(".s2-flame"), { transformOrigin: "50% 100%" });
      gsap.to(q(".s2-flame"), { scaleY: 1.2, scaleX: 0.9, duration: 0.5, repeat: -1, yoyo: true, stagger: 0.15, ease: "sine.inOut" });
      gsap.to(q(".s2-steam"), { strokeDashoffset: -180, duration: 7, repeat: -1, ease: "none" });
      gsap.fromTo(q(".s3-bubble"), { y: 0, opacity: 0.8 }, { y: -90, opacity: 0, duration: 2.2, repeat: -1, stagger: 0.5, ease: "none" });
      gsap.to(q(".s4-gear"), { rotation: 360, svgOrigin: "600 380", duration: 6, repeat: -1, ease: "none" });
      gsap.fromTo(q(".s4-drop"), { y: 0, opacity: 1 }, { y: 40, opacity: 0.2, duration: 0.7, repeat: -1, stagger: 0.14, ease: "none" });
      gsap.to(q(".s7-wave, .s7-front"), { x: -120, duration: 4, repeat: -1, ease: "none" });
      gsap.to(q(".s7-ship"), { y: 4, duration: 2.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(q(".s8-wave1"), { x: -120, duration: 6, repeat: -1, ease: "none" });
      gsap.to(q(".s8-wave2"), { x: 120, duration: 5, repeat: -1, ease: "none" });
      gsap.to(q(".s8-wave3"), { x: -120, duration: 3.5, repeat: -1, ease: "none" });
      gsap.to(q(".s8-wave4"), { x: 120, duration: 3, repeat: -1, ease: "none" });
      gsap.to(q(".s8-route"), { strokeDashoffset: -48, duration: 1.6, repeat: -1, ease: "none" });
      gsap.to(q(".s8-bird"), { x: 140, y: -14, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.4 });
      gsap.fromTo(q(".s8-ship"), { rotation: -0.6, svgOrigin: "600 470" }, { rotation: 0.6, svgOrigin: "600 470", duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.fromTo(q(".s9-pulse"), { scale: 0.6, opacity: 0.9, transformOrigin: "50% 50%" }, { scale: 3, opacity: 0, duration: 2.2, repeat: -1, stagger: 0.28, ease: "power1.out" });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[94vh] lg:min-h-screen flex flex-col justify-center bg-charcoal text-ivory overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div ref={imagesRef} className="absolute inset-0 -top-10 -bottom-10">
          <Image
            src={HERO_IMG}
            alt="Whole Indian turmeric rhizomes, golden turmeric powder, black peppercorns and green cardamom on dark slate"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-75"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#141614]/95 via-[#141614]/70 to-[#141614]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141614] via-transparent to-[#141614]/65" />
      </div>

      <div className="h-20 shrink-0" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-10 bg-gold" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
                {brandConfig.commercial.businessModel} · India to Global Markets
              </span>
            </div>

            <h1
              ref={headlineRef}
              className="font-serif text-[2.75rem] sm:text-[4rem] lg:text-[5.25rem] xl:text-[5.85rem] font-normal leading-[0.98] tracking-[-0.015em] text-ivory"
            >
              <span className="hero-line block">Indian Bulk Spices.</span>
              <span className="hero-line block italic text-gold-light">
                Supplied to Specification.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base sm:text-lg text-ivory/80 font-light leading-relaxed">
              Own-brand Indian whole, ground, and custom-milled spices—led by{" "}
              <strong className="font-medium text-ivory">
                Alleppey &amp; Erode Turmeric
              </strong>
              —exported in bulk to international food manufacturers,
              seasoning blenders, and bulk spice importers worldwide.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/rfq"
                className="inline-flex items-center gap-2.5 bg-gold text-forest-deep px-7 py-4 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-gold-light transition-colors"
              >
                <span>Request Bulk Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/turmeric"
                className="inline-flex items-center gap-2.5 border border-ivory/35 text-ivory px-7 py-4 text-xs uppercase tracking-[0.14em] font-medium hover:border-gold hover:text-gold transition-colors"
              >
                <span>Explore Flagship Turmeric</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-ivory/15 lg:pl-8 space-y-5">
            <div
              ref={stageRef}
              aria-hidden="true"
              className="relative aspect-[2/1] w-full overflow-hidden border border-ivory/15 bg-[#141614]/50 backdrop-blur-[2px]"
            >
              {SCENES.map((Scene, i) => (
                <div
                  key={i}
                  className={`live-scene sc${i + 1} absolute inset-0 flex items-center justify-center p-2`}
                  style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? "visible" : "hidden" }}
                >
                  <svg
                    viewBox="0 0 1200 600"
                    className="h-full w-full"
                    preserveAspectRatio="xMidYMid meet"
                    fill="none"
                    stroke={I}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <Scene />
                  </svg>
                </div>
              ))}
            </div>

            <div className="border-t border-ivory/15 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                Flagship Program
              </p>
              <p className="font-serif text-2xl text-ivory mt-1">
                4.0% &amp; 4.5%+ Target Curcumin
              </p>
              <p className="text-xs text-ivory/65 mt-1 leading-relaxed">
                Whole cured fingers &amp; custom-milled powder, verified by
                lot-specific third-party COA.
              </p>
            </div>
            <div className="border-t border-ivory/15 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                Commercial Scope
              </p>
              <p className="text-sm text-ivory/90 mt-1">
                FCL &amp; Palletized LCL · FOB / CIF / CFR
              </p>
              <p className="text-xs text-ivory/65 mt-1">
                International import &amp; lot-COA documentation ready.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
