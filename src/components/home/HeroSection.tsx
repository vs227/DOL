"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const HERO_IMG = "/images/hero-spices.jpg";

const I = "#EDE7D6"; // ivory line
const G = "#D6AA48"; // turmeric gold
const BG = "#141614"; // warm charcoal

const dp = { className: "d", pathLength: 1 } as const;

const r2 = (n: number) => Math.round(n * 100) / 100;

const pt = (cx: number, cy: number, r: number, deg: number) => ({
  x: r2(cx + r * Math.cos((deg * Math.PI) / 180)),
  y: r2(cy - r * Math.sin((deg * Math.PI) / 180)),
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

/* ================================================================== */
/*  Scene 1: dawn over the turmeric fields                             */
/*  The sun rises behind the ridges, coconut palms stand on the        */
/*  skyline and rows of turmeric plants grow in, in perspective.       */
/* ================================================================== */

const HORIZON = 392;

// Blend gold into the charcoal background -> opaque tones, so nearer
// rows properly hide the rows behind them.
const mixGold = (f: number) => {
  const c = (a: number, b: number) => Math.round(a + (b - a) * f);
  const hx = (n: number) => n.toString(16).padStart(2, "0");
  return `#${hx(c(20, 214))}${hx(c(22, 170))}${hx(c(20, 72))}`;
};

const LEAVES = [
  { lean: -58, h: 112, w: 17 },
  { lean: -26, h: 142, w: 19 },
  { lean: 2, h: 162, w: 21 },
  { lean: 30, h: 138, w: 19 },
  { lean: 60, h: 108, w: 17 },
];

const PLANT_ROWS = [-3, -2, -1, 0, 1, 2, 3];
const PLANT_DEPTHS = [0.1, 0.24, 0.44, 0.72, 1];

const PLANTS = PLANT_DEPTHS.flatMap((s) => {
  const y = HORIZON + 190 * s;
  const sc = 0.26 + 0.74 * s;
  return PLANT_ROWS.map((k) => {
    const x = 600 + k * 200 * s;
    return {
      key: `${s}-${k}`,
      fill: mixGold(0.1 + 0.1 * s),
      line: 0.4 + 0.55 * s,
      sw: 1.2 + 0.8 * s,
      ribs: s >= 0.44,
      leaves: LEAVES.map((l, i) => {
        const h = l.h * sc;
        const lean = l.lean * sc;
        const w = l.w * sc;
        const tx = x + lean;
        const ty = y - h;
        const mx = x + lean * 0.5;
        const my = y - h * 0.55;
        return {
          key: i,
          d: `M${x} ${y} Q${mx - w} ${my} ${tx} ${ty} Q${mx + w} ${my} ${x} ${y}Z`,
          rib: `M${x} ${y} Q${mx} ${my} ${tx} ${ty}`,
        };
      }),
    };
  });
});

// Furrow lines converge on the vanishing point and run through every plant row
const FURROWS = PLANT_ROWS.map((k) => 600 + k * 200 * ((600 - HORIZON) / 190));

const RIDGE_FAR = `M0 322 C110 296 220 308 330 290 S540 266 680 286 S960 274 1200 304 V${HORIZON + 2} H0Z`;
const RIDGE_NEAR = `M0 356 C170 334 310 350 480 338 S810 328 1010 344 S1140 350 1200 342 V${HORIZON + 2} H0Z`;

const Palm = ({ x, y, h, lean }: { x: number; y: number; h: number; lean: number }) => {
  const cx = x + lean;
  const cy = y - h;
  const L = h * 0.52;
  return (
    <g className="s1-palm" stroke={I} strokeOpacity={0.62}>
      <path d={`M${x} ${y} Q${r2(x + lean * 0.2)} ${r2(y - h * 0.5)} ${cx} ${cy}`} strokeWidth={3.2} />
      {[165, 140, 112, 85, 58, 32, 8].map((a) => {
        const r = (a * Math.PI) / 180;
        const ex = r2(cx + L * Math.cos(r));
        const ey = r2(cy - L * Math.sin(r) + L * 0.34);
        const qx = r2(cx + L * 0.55 * Math.cos(r));
        const qy = r2(cy - L * 0.55 * Math.sin(r) - L * 0.18);
        return <path key={a} d={`M${cx} ${cy} Q${qx} ${qy} ${ex} ${ey}`} strokeWidth={2.2} />;
      })}
    </g>
  );
};

function SceneFarm() {
  return (
    <>
      <defs>
        <linearGradient id="s1-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={G} stopOpacity={0} />
          <stop offset="1" stopColor={G} stopOpacity={0.22} />
        </linearGradient>
      </defs>
      <rect x={0} y={150} width={1200} height={HORIZON - 150} fill="url(#s1-glow)" stroke="none" />

      <g className="s1-cloud" strokeOpacity={0.24} strokeWidth={2.4}>
        <path d="M110 108 h160 M150 126 h96" />
      </g>
      <g className="s1-cloud" strokeOpacity={0.18} strokeWidth={2.4}>
        <path d="M470 70 h130 M500 88 h74" />
      </g>

      {/* Sun: rises from behind the ridges */}
      <g className="s1-sun">
        <circle className="s1-halo" cx={870} cy={214} r={104} fill={G} fillOpacity={0.1} stroke="none" />
        <circle cx={870} cy={214} r={142} stroke={G} strokeOpacity={0.28} strokeWidth={1.8} />
        <circle cx={870} cy={214} r={60} fill={G} fillOpacity={0.95} stroke="none" />
      </g>

      <path d={RIDGE_FAR} fill={BG} strokeOpacity={0.28} strokeWidth={2} />
      <path d={RIDGE_NEAR} fill={BG} strokeOpacity={0.5} strokeWidth={2.2} />

      <Palm x={110} y={352} h={118} lean={14} />
      <Palm x={196} y={356} h={84} lean={-8} />
      <Palm x={1085} y={349} h={104} lean={-12} />

      {/* Field */}
      <path d={`M0 ${HORIZON} H1200 V600 H0Z`} fill={BG} stroke="none" />
      <path d={`M0 ${HORIZON} H1200`} strokeOpacity={0.45} strokeWidth={2} />
      {FURROWS.map((x, i) => (
        <path key={i} d={`M600 ${HORIZON} L${x} 600`} strokeOpacity={0.12} strokeWidth={1.6} />
      ))}

      {PLANTS.map((p) => (
        <g key={p.key} className="s1-plant">
          {p.leaves.map((l) => (
            <path
              key={l.key}
              d={l.d}
              fill={p.fill}
              stroke={G}
              strokeOpacity={p.line}
              strokeWidth={p.sw}
            />
          ))}
          {p.ribs &&
            p.leaves.map((l) => (
              <path key={`r${l.key}`} d={l.rib} stroke={G} strokeOpacity={p.line * 0.55} strokeWidth={1.2} />
            ))}
        </g>
      ))}
    </>
  );
}

/* ================================================================== */
/*  Scene 2: processing line                                           */
/*  boil (steam tank) > sun-dry (rack) > polish (drum) > packed bin    */
/* ================================================================== */

const Flame = ({ x, h, o }: { x: number; h: number; o: number }) => (
  <path
    className="s2-flame"
    d={`M${x - 13} 520 C${x - 19} ${520 - h * 0.5} ${x - 2} ${520 - h * 0.64} ${x - 4} ${520 - h} C${x + 15} ${520 - h * 0.64} ${x + 21} ${520 - h * 0.34} ${x + 13} 520Z`}
    fill={G}
    fillOpacity={o}
    stroke="none"
  />
);

const Finger = ({
  x,
  y,
  a = 0,
  rx = 21,
  ry = 7,
  cls,
  fo = 1,
}: {
  x: number;
  y: number;
  a?: number;
  rx?: number;
  ry?: number;
  cls?: string;
  fo?: number;
}) => (
  <ellipse
    className={cls}
    cx={x}
    cy={y}
    rx={rx}
    ry={ry}
    transform={a ? `rotate(${a} ${x} ${y})` : undefined}
    fill={G}
    fillOpacity={fo}
    stroke="none"
  />
);

const TRAYS = [320, 400, 480];
const TRAY_X = [474, 520, 566, 612, 658, 704];

function SceneCuring() {
  return (
    <>
      <path d="M40 520 H1160" strokeOpacity={0.3} />

      {/* A. Boiling tank on a wood-fired furnace */}
      <g className="s2-st">
        {[170, 210, 250].map((x, i) => (
          <path
            key={x}
            className="s2-steam"
            d={`M${x} 258 C${x - 18} 232 ${x + 18} 212 ${x} 186 C${x - 12} 164 ${x + 10} 150 ${x + 2} 126`}
            strokeDasharray="6 12"
            strokeWidth={2.4}
            strokeOpacity={0.5 - i * 0.08}
          />
        ))}
        <path d="M130 290 V462 Q130 470 138 470 H282 Q290 470 290 462 V290" fill={BG} strokeWidth={2.4} />
        <ellipse cx={210} cy={290} rx={80} ry={16} fill={BG} strokeWidth={2.4} />
        <path d="M198 274 Q210 258 222 274" strokeOpacity={0.8} />
        <path d="M130 332 H290 M130 436 H290" strokeOpacity={0.3} strokeWidth={1.6} />
        <circle cx={210} cy={385} r={38} fill={BG} strokeWidth={2.4} />
        <circle className="s2-liquid" cx={210} cy={385} r={31} fill={G} fillOpacity={0.55} stroke="none" />
        <circle className="s2-bubble" cx={196} cy={398} r={4} strokeOpacity={0.85} strokeWidth={1.6} />
        <circle className="s2-bubble" cx={216} cy={392} r={5} strokeOpacity={0.85} strokeWidth={1.6} />
        <circle className="s2-bubble" cx={205} cy={378} r={3} strokeOpacity={0.85} strokeWidth={1.6} />
        <rect x={130} y={470} width={160} height={50} fill={BG} strokeWidth={2.4} />
        <path d="M175 520 V502 Q210 476 245 502 V520Z" fill="#0b0c0b" strokeOpacity={0.6} strokeWidth={2} />
        <Flame x={192} h={26} o={0.85} />
        <Flame x={212} h={36} o={0.95} />
        <Flame x={232} h={24} o={0.7} />
      </g>

      {/* B. Sun-drying rack: fingers deepen in colour as they cure */}
      <g className="s2-st">
        <circle className="s2-sun" cx={580} cy={150} r={30} fill={G} fillOpacity={0.95} stroke="none" />
        <g className="s2-rays" stroke={G} strokeWidth={3} strokeOpacity={0.8}>
          {Array.from({ length: 12 }, (_, k) => {
            const a = k * 30;
            const p1 = pt(580, 150, 42, a);
            const p2 = pt(580, 150, 56, a);
            return <line key={a} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} />;
          })}
        </g>
        <path d="M430 250 V520 M730 250 V520 M418 250 H742" strokeWidth={2.4} />
        {TRAYS.map((y) => (
          <g key={y}>
            <path d={`M432 ${y} H728`} strokeWidth={3} />
            <path d={`M432 ${y - 10} V${y} M728 ${y - 10} V${y}`} strokeOpacity={0.6} strokeWidth={2} />
            {TRAY_X.map((x, i) => (
              <Finger key={x} cls="s2-dry" x={x} y={y - 9} a={i % 2 ? 6 : -6} fo={0.55} />
            ))}
          </g>
        ))}
      </g>

      {/* C. Polishing drum, hopper and packed bin */}
      <g className="s2-st">
        <path d="M904 446 L878 520 M1016 446 L1042 520" strokeWidth={2.4} />
        <path d="M912 214 H1008 L986 262 H934Z" fill={BG} strokeWidth={2.4} />
        <path d="M944 262 V278 M976 262 V278" strokeOpacity={0.7} />
        <g className="s2-drum">
          <circle cx={960} cy={372} r={96} fill={BG} strokeWidth={2.4} />
          <circle cx={960} cy={372} r={80} strokeOpacity={0.3} strokeWidth={1.6} />
          {Array.from({ length: 8 }, (_, k) => {
            const a = k * 45;
            const p1 = pt(960, 372, 80, a);
            const p2 = pt(960, 372, 96, a);
            return <line key={a} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} />;
          })}
          <circle cx={960} cy={372} r={10} strokeOpacity={0.8} />
          <Finger cls="s2-fing" x={922} y={342} a={30} rx={22} ry={7.5} fo={0.35} />
          <Finger cls="s2-fing" x={990} y={328} a={-20} rx={22} ry={7.5} fo={0.35} />
          <Finger cls="s2-fing" x={1006} y={384} a={70} rx={22} ry={7.5} fo={0.35} />
          <Finger cls="s2-fing" x={946} y={416} a={-40} rx={22} ry={7.5} fo={0.35} />
          <Finger cls="s2-fing" x={908} y={392} a={10} rx={22} ry={7.5} fo={0.35} />
        </g>
        <path d="M1030 442 L1100 476 M1020 458 L1088 492" strokeWidth={2.4} />
        <path d="M1088 470 V520 H1168 V470" fill={BG} strokeWidth={2.4} />
        <Finger cls="s2-out" x={1112} y={506} rx={18} ry={6.5} />
        <Finger cls="s2-out" x={1144} y={506} rx={18} ry={6.5} />
        <Finger cls="s2-out" x={1126} y={493} rx={18} ry={6.5} />
        <Finger cls="s2-out" x={1152} y={492} rx={18} ry={6.5} />
        <Finger cls="s2-in" x={952} y={196} rx={19} ry={6.5} />
        <Finger cls="s2-in" x={974} y={178} rx={19} ry={6.5} />
        <Finger cls="s2-in" x={940} y={176} rx={19} ry={6.5} />
      </g>

      {/* Flow between stations */}
      <g className="s2-flowarr">
        <path className="s2-flow" d="M302 400 H416" stroke={G} strokeWidth={3} strokeDasharray="8 10" />
        <path d="M406 389 L418 400 L406 411" stroke={G} strokeWidth={3} />
      </g>
      <g className="s2-flowarr">
        <path className="s2-flow" d="M742 400 H852" stroke={G} strokeWidth={3} strokeDasharray="8 10" />
        <path d="M842 389 L854 400 L842 411" stroke={G} strokeWidth={3} />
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
      gsap.set(q(".s1-plant"), { transformOrigin: "50% 100%" });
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

      // 1. Farm: the sun rises behind the ridges, then the rows grow in
      tl.fromTo(q(".s1-sun"), { y: 150 }, { y: 0, duration: 1.4, ease: "power1.out" }, T(0))
        .fromTo(
          q(".s1-plant"),
          { scaleY: 0 },
          { scaleY: 1, duration: 0.7, stagger: { each: 0.022, from: "start" }, ease: "power2.out" },
          T(0) + 0.2
        );

      // 2. Processing: boil -> sun-dry -> polish -> packed
      tl.fromTo(q(".s2-st"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.25, ease: "power2.out" }, T(1) + 0.05)
        .fromTo(q(".s2-flowarr"), { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.3 }, T(1) + 0.45)
        .fromTo(q(".s2-liquid"), { fillOpacity: 0.08 }, { fillOpacity: 0.6, duration: 0.7 }, T(1) + 0.5)
        .fromTo(q(".s2-dry"), { fillOpacity: 0.18 }, { fillOpacity: 1, duration: 0.5, stagger: 0.03 }, T(1) + 0.8)
        .fromTo(q(".s2-in"), { y: -36, opacity: 1 }, { y: 30, duration: 0.45, stagger: 0.14, ease: "power1.in" }, T(1) + 0.85)
        .to(q(".s2-in"), { opacity: 0, duration: 0.08, stagger: 0.14 }, T(1) + 1.2)
        .fromTo(q(".s2-drum"), { rotation: 0 }, { rotation: 540, svgOrigin: "960 372", duration: 1.15, ease: "power1.inOut" }, T(1) + 0.95)
        .fromTo(q(".s2-fing"), { fillOpacity: 0.3 }, { fillOpacity: 1, duration: 0.8 }, T(1) + 1.1)
        .fromTo(q(".s2-out"), { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.1, ease: "power2.out" }, T(1) + 1.75);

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
      gsap.fromTo(q(".s1-halo"), { scale: 0.94, opacity: 0.75, svgOrigin: "870 214" }, { scale: 1.1, opacity: 1, svgOrigin: "870 214", duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(q(".s1-cloud"), { x: 70, duration: 14, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 3 });
      gsap.fromTo(q(".s1-palm"), { rotation: -1.2, transformOrigin: "50% 100%" }, { rotation: 1.2, transformOrigin: "50% 100%", duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.6 });
      gsap.to(q(".s2-rays"), { rotation: 360, svgOrigin: "580 150", duration: 18, repeat: -1, ease: "none" });
      gsap.fromTo(q(".s2-bubble"), { y: 0, opacity: 0.9 }, { y: -18, opacity: 0, duration: 1.4, repeat: -1, stagger: 0.35, ease: "none" });
      gsap.to(q(".s2-flow"), { strokeDashoffset: -36, duration: 1.1, repeat: -1, ease: "none" });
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
            <h1
              ref={headlineRef}
              className="font-serif text-[2.5rem] sm:text-[3.75rem] md:text-[4.5rem] lg:text-[5.25rem] font-normal leading-[1.02] tracking-[-0.015em] text-ivory"
            >
              <span className="hero-line block text-ivory">Indian by Origin.</span>
              <span className="hero-line block italic text-gold-muted mt-1 sm:mt-1.5">
                Global by Nature.
              </span>
            </h1>

            <p className="mt-6 sm:mt-7 max-w-xl text-base sm:text-lg text-ivory/80 font-light leading-relaxed">
              An Indian bulk spice supplier serving the global food and ingredient industry.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2.5 bg-gold text-forest-deep px-7 py-3.5 sm:py-4 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-gold-light transition-colors min-w-[160px]"
              >
                <span>Explore Our Portfolio</span>
              </Link>
              <Link
                href="/rfq"
                className="inline-flex items-center justify-center gap-2.5 border border-ivory/35 text-ivory px-7 py-3.5 sm:py-4 text-xs uppercase tracking-[0.14em] font-medium hover:border-gold hover:text-gold transition-colors min-w-[160px]"
              >
                <span>Trade Enquiries</span>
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
          </div>
        </div>
      </div>
    </section>
  );
}