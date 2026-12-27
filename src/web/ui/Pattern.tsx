import type { CSSProperties, ReactNode } from "react";
import type { Action } from "../../shared/types";

/** Where the lanes of the merge meet, the room one block takes with its gap, and half of a rounded corner. */
const [JOIN, SLOT, BEND] = [118, 32, 8];
/** Lanes from the outside in, so that the outer ones run into the inner ones and all of them into the middle. */
const LANES = [-46, 18, 46, -18].map((off, n) => {
  const d = Math.abs(off);
  const s = Math.sign(off);
  const b = BEND * Math.SQRT1_2;
  return {
    d: `M-40 ${60 + off}H${JOIN - d - BEND}Q${JOIN - d} ${60 + off} ${JOIN - d + b} ${60 + off - s * b}L${JOIN - b} ${60 + s * b}Q${JOIN} 60 ${JOIN + BEND} 60H260`,
    // Every lane has one slot in four. A slope is longer than the way straight on, and without that the blocks would meet.
    from: -(n * SLOT + d * (Math.SQRT2 - 1)),
  };
});

/** Every action has its own moving artwork, so a sign can be recognised before it is read. */
const ART: Partial<Record<Action, ReactNode>> = {
  // Four tracks becoming one. The trains of each fit into the gaps of the others.
  merge: (
    <g className="zip">
      <path className="bed" d={LANES.map((l) => l.d).join("")} />
      {LANES.map((l) => (
        <path key={l.d} d={l.d} style={{ "--from": `${l.from}px` } as CSSProperties} />
      ))}
    </g>
  ),
  // A lens opening.
  review: (
    <g className="rings">
      {[0, 1, 2, 3].map((n) => (
        <circle key={n} cx="150" cy="60" r="86" style={{ animationDelay: `${-n * 1.5}s` }} />
      ))}
    </g>
  ),
  // Track work.
  fix: (
    <g className="hazard">
      {Array.from({ length: 13 }, (_, n) => (
        <path key={n} d={`M${n * 34 - 130} 130L${n * 34 - 10} -10`} />
      ))}
    </g>
  ),
  // Somebody missing in a row of people.
  ask: (
    <g className="wave">
      {Array.from({ length: 24 }, (_, n) => (
        <circle
          key={n}
          cx={14 + (n % 8) * 26}
          cy={24 + Math.floor(n / 8) * 34}
          r="5"
          style={{ animationDelay: `${(n % 8) * 0.16 + Math.floor(n / 8) * 0.22}s` }}
        />
      ))}
    </g>
  ),
  // Roads leaving a crossing.
  decide: (
    <g className="rays">
      {Array.from({ length: 12 }, (_, n) => (
        <path key={n} d="M150 60L330 40V80z" transform={`rotate(${n * 30} 150 60)`} />
      ))}
    </g>
  ),
  agent: (
    <g className="orbits">
      {[34, 58, 84].map((r, n) => (
        <g key={r} style={{ animationDuration: `${7 + n * 5}s` }}>
          <circle className="o" cx="150" cy="60" r={r} />
          <circle className="s" cx={150 + r} cy="60" r="6" />
        </g>
      ))}
    </g>
  ),
  start: (
    <g className="chev">
      {[0, 1, 2, 3, 4].map((n) => (
        <path key={n} d={`M${n * 46 - 20} 10l44 50-44 50`} style={{ animationDelay: `${n * 0.18}s` }} />
      ))}
    </g>
  ),
  done: (
    <g className="flow">
      {[0, 1, 2].map((n) => (
        <path key={n} d={`M-20 ${30 + n * 30}H260`} />
      ))}
    </g>
  ),
};
export const Pattern = ({ act }: { act: Action }) => {
  const art = act === "hand" ? ART.decide : ART[act];
  return art ? (
    <svg className="pat" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {art}
    </svg>
  ) : null;
};
