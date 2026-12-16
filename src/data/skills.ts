// src/data/skills.ts
//
// The skill tree: what a student can do after each video, grouped by the
// ACS Exams Institute's Anchoring Concepts Content Map (the ten "big ideas"
// of chemistry), plus the mathematical toolkit those ideas rest on.
//
// A skill is learned when its lecture is marked watched (in any book that
// carries it) and practiced when its problem set is marked solved. Progress
// lives in the same localStorage keys as the chapter checkmarks.
//
// Each skill sits at a hand-placed (col, row) inside its lane, so that the
// prerequisite lines don't run behind other tiles; `col` must be greater
// than the col of every skill it requires (checked below).

import type { BookData } from '../types/book';
import { thermodynamicsBook } from './books/thermodynamics';
import { quantumMechanicsBook } from './books/quantum-mechanics';

export const BOOKS: BookData[] = [thermodynamicsBook, quantumMechanicsBook];

export type LaneId = 'math' | 'energy' | 'visualization';

export interface Lane {
  id: LaneId;
  /** Roman numeral of the ACS anchoring concept, if the lane is one. */
  numeral?: string;
  name: string;
  /** One sentence, in our words, on what the lane covers. */
  about: string;
}

export const LANES: Lane[] = [
  {
    id: 'math',
    name: 'Mathematical toolkit',
    about:
      'Not one of the ten anchoring concepts: the calculus and algebra that physical chemistry is written in.',
  },
  {
    id: 'energy',
    numeral: 'VI',
    name: 'Energy and thermodynamics',
    about: 'How energy moves as heat and work, and what that decides about which changes can happen.',
  },
  {
    id: 'visualization',
    numeral: 'X',
    name: 'Visualization',
    about: 'Moving between the molecular picture and the bulk properties we measure.',
  },
];

export interface SkillSpec {
  id: string;
  /** 8-bit icon: public/skills/<id>.png, 32x32 (see assets-src/skill-icons). */
  /** Name on the tile. */
  short: string;
  /** Full name in the detail panel. */
  name: string;
  /** What a student can do once they have it. */
  outcome: string;
  lane: LaneId;
  col: number;
  row: number;
  requires: string[];
  /** The lecture that teaches it, and the timestamp label where it starts. */
  lecture?: { chapter: string; at?: string };
  /** The chapter whose problem set practices it. */
  practice?: { chapter: string };
  /** A video still in production: shown as a dashed, predicted tile. */
  planned?: string;
  /** A problem set still in production. */
  practicePlanned?: string;
}

const SPECS: SkillSpec[] = [
  // Mathematical toolkit
  {
    id: 'functions', short: 'Functions', name: 'Functions and their domains',
    outcome: 'Read what a function maps, and say where its domain ends and the physics stops applying.',
    lane: 'math', col: 0, row: 0, requires: [],
    lecture: { chapter: 'functions', at: 'Function Domains' },
    practice: { chapter: 'functions' },
  },
  {
    id: 'calculus', short: 'Calculus', name: 'Derivatives and integrals',
    outcome: 'Explain where derivatives and integrals come from, and use them on physical quantities.',
    lane: 'math', col: 1, row: 0, requires: ['functions'],
    lecture: { chapter: 'calculus', at: 'Where Derivatives Come From' },
    practicePlanned: 'Master Calculus: 5 Practice Problems',
  },
  {
    id: 'complex-numbers', short: 'Complex numbers', name: 'Complex numbers and phase',
    outcome: "Work with magnitudes, conjugates and phase angles, and use Euler's formula to describe waves.",
    lane: 'math', col: 1, row: 1, requires: ['functions'],
    lecture: { chapter: 'complex-numbers', at: "Phase Angle & Euler's Formula" },
    practice: { chapter: 'complex-numbers' },
  },
  {
    id: 'partial-derivatives', short: 'Partial derivatives', name: 'Partial derivatives',
    outcome: 'Take a partial derivative while holding the right variables fixed, and write a total differential.',
    lane: 'math', col: 2, row: 0, requires: ['calculus'],
    lecture: { chapter: 'multivariate-derivatives', at: 'Linear Partial Derivatives' },
  },
  {
    id: 'differential-equations', short: 'Differential equations', name: 'Differential equations',
    outcome: 'Set up and read ordinary and partial differential equations, starting from the harmonic oscillator.',
    lane: 'math', col: 3, row: 0, requires: ['partial-derivatives'],
    lecture: { chapter: 'multivariate-derivatives', at: 'Differential Equations' },
  },
  {
    id: 'jacobians', short: 'Coordinates', name: 'Coordinate systems and Jacobians',
    outcome: 'Change to polar or spherical coordinates and carry the Jacobian into an integral.',
    lane: 'math', col: 3, row: 1, requires: ['partial-derivatives'],
    lecture: { chapter: 'coordinate-systems', at: 'Jacobians' },
  },
  {
    id: 'legendre', short: 'Legendre transform', name: 'The Legendre transform',
    outcome: "Swap a function's variable for its slope, and keep all its information by using the tangent line's intercept.",
    lane: 'math', col: 3, row: 2, requires: ['partial-derivatives'],
    lecture: { chapter: 'helmholtz-gibbs-energies', at: 'The Legendre Transform' },
  },

  // VI. Energy and thermodynamics
  {
    id: 'work', short: 'Work', name: 'Reversible and irreversible work',
    outcome: 'Compute the work of a gas expanding or compressed, reversibly or not, and compare them around a cycle.',
    lane: 'energy', col: 2, row: 0, requires: ['calculus'],
    lecture: { chapter: 'path-and-state', at: 'Irreversible Work' },
  },
  {
    id: 'state-and-path', short: 'State and path', name: 'State and path functions',
    outcome: 'Tell a state function from a path function, and show it with a cyclic integral.',
    lane: 'energy', col: 3, row: 1, requires: ['partial-derivatives'],
    lecture: { chapter: 'path-and-state', at: 'Introduction: What are Path Functions?' },
  },
  {
    id: 'carnot', short: 'Carnot cycle', name: 'The Carnot cycle',
    outcome: 'Follow a Carnot engine through its four steps and find its efficiency from two temperatures.',
    lane: 'energy', col: 3, row: 0, requires: ['work'],
    lecture: { chapter: 'entropy-carnot-cycle', at: 'History: The Carnot Cycle' },
  },
  {
    id: 'enthalpy', short: 'Enthalpy', name: 'Internal energy and enthalpy',
    outcome: 'Say when to use U and when to use H, and why H = U + PV is the heat at constant pressure.',
    lane: 'energy', col: 4, row: 1, requires: ['state-and-path'],
    lecture: { chapter: 'internal-energy-enthalpy', at: 'Enthalpy' },
  },
  {
    id: 'second-law', short: 'Second law', name: 'Entropy and the second law',
    outcome: 'Use the second law and the Clausius inequality to decide which changes can happen on their own.',
    lane: 'energy', col: 4, row: 0, requires: ['carnot', 'state-and-path'],
    lecture: { chapter: 'entropy-carnot-cycle', at: 'The Second Law' },
  },
  {
    id: 'hess', short: "Hess's law", name: "Hess's law",
    outcome: 'Predict a reaction enthalpy from standard heats of formation, by any path you like.',
    lane: 'energy', col: 5, row: 1, requires: ['enthalpy'],
    lecture: { chapter: 'thermochemistry', at: "Hess's Law & Path Independence" },
  },
  {
    id: 'heat-capacity', short: 'Heat capacity', name: 'Heat capacity',
    outcome: 'Relate heat capacities at constant pressure and volume, and explain why Cp − Cv = R for an ideal gas.',
    lane: 'energy', col: 5, row: 2, requires: ['enthalpy'],
    lecture: { chapter: 'internal-energy-enthalpy', at: 'Heat Capacity' },
  },
  {
    id: 'gibbs', short: 'Gibbs energy', name: 'Helmholtz and Gibbs energies',
    outcome: 'Find the most work a process can do from its Helmholtz or Gibbs energy.',
    lane: 'energy', col: 5, row: 0, requires: ['second-law', 'enthalpy'],
    lecture: { chapter: 'helmholtz-gibbs-energies', at: 'The Maximum Work' },
  },
  {
    id: 'kirchhoff', short: "Kirchhoff's law", name: "Kirchhoff's law",
    outcome: 'Carry a reaction enthalpy from one temperature to another with the heat capacities.',
    lane: 'energy', col: 6, row: 1, requires: ['hess', 'heat-capacity'],
    lecture: { chapter: 'thermochemistry', at: "Kirchhoff's Law & Temperature Dependence" },
  },
  {
    id: 'fundamental-equation', short: 'Fundamental equation', name: 'The fundamental equation',
    outcome: 'Write dU = T dS − P dV, read T and P as slopes of U, and derive the matching equations for H, A and G.',
    lane: 'energy', col: 6, row: 0, requires: ['gibbs', 'legendre'],
    lecture: { chapter: 'helmholtz-gibbs-energies', at: 'The Fundamental Equation' },
  },

  // X. Visualization
  {
    id: 'microstates', short: 'Microstates', name: 'Entropy as microstates',
    outcome: 'Connect entropy to the number of ways energy can be spread out, S = k ln Ω.',
    lane: 'visualization', col: 5, row: 0, requires: ['second-law'],
    lecture: { chapter: 'entropy-carnot-cycle', at: 'Microscopic View: Dispersion of Energy' },
  },
  {
    id: 'molecular-motion', short: 'Molecular motion', name: 'Heat capacity from molecular motion',
    outcome: 'Explain a heat capacity from the motions a molecule can store energy in.',
    lane: 'visualization', col: 6, row: 0, requires: ['heat-capacity'],
    lecture: { chapter: 'internal-energy-enthalpy', at: 'Molecular Interpretation' },
  },
];

/** A place a skill is taught or practiced: one book's copy of a video. */
export interface SkillSource {
  bookTitle: string;
  chapterNumber: number;
  chapterTitle: string;
  /** localStorage slug, as ChapterRow builds it. */
  slug: string;
  href: string;
  youtubeUrl?: string;
  time?: string;
}

export interface Skill extends SkillSpec {
  /** Position in the suggested order, shown like an atomic number. */
  ordinal: number;
  lectures: SkillSource[];
  practices: SkillSource[];
  /** Ranks a skill can reach: 1 (learned) or 2 (learned and practiced). */
  maxRank: 1 | 2;
  unlocks: string[];
}

function findSources(specId: string, chapterId: string, kind: 'lecture' | 'practice', at?: string): SkillSource[] {
  const sources: SkillSource[] = [];
  for (const book of BOOKS) {
    book.chapters.forEach((ch, idx) => {
      if (ch.id !== chapterId) return;
      const n = idx + 1;
      const video = kind === 'lecture' ? ch : ch.problemSet;
      if (!video?.youtubeId) return;
      let seconds: number | undefined;
      let time: string | undefined;
      if (at) {
        const stamp = video.timestamps?.find((t) => t.label === at);
        if (!stamp) {
          throw new Error(`Skill "${specId}": no timestamp "${at}" in ${book.id} chapter "${chapterId}"`);
        }
        seconds = stamp.seconds;
        time = stamp.time;
      }
      sources.push({
        bookTitle: book.subjectTitle ?? book.title,
        chapterNumber: n,
        chapterTitle: kind === 'lecture' ? ch.title : ch.problemSet!.title,
        slug: `${book.id}-${kind === 'lecture' ? 'ch' : 'ps'}${n}-${ch.id}`,
        href: `/${book.slug}/#ch-${n}`,
        youtubeUrl: `https://youtu.be/${video.youtubeId}${seconds ? `?t=${seconds}` : ''}`,
        time,
      });
    });
  }
  if (sources.length === 0) {
    throw new Error(`Skill "${specId}": no ${kind} video for chapter "${chapterId}" in any book`);
  }
  return sources;
}

function build(): Skill[] {
  const byId = new Map(SPECS.map((s) => [s.id, s]));
  const laneOrder = LANES.map((l) => l.id);

  for (const s of SPECS) {
    if (!s.lecture && !s.planned) throw new Error(`Skill "${s.id}" needs a lecture or a planned video`);
    for (const r of s.requires) {
      const req = byId.get(r);
      if (!req) throw new Error(`Skill "${s.id}" requires unknown skill "${r}"`);
      if (req.col >= s.col) throw new Error(`Skill "${s.id}" must sit right of "${r}"`);
    }
  }
  const taken = new Set<string>();
  for (const s of SPECS) {
    const cell = `${s.lane}:${s.col}:${s.row}`;
    if (taken.has(cell)) throw new Error(`Skill "${s.id}" overlaps another tile at ${cell}`);
    taken.add(cell);
  }

  const ordered = [...SPECS].sort(
    (a, b) =>
      a.col - b.col ||
      laneOrder.indexOf(a.lane) - laneOrder.indexOf(b.lane) ||
      a.row - b.row
  );

  return ordered.map((s, i) => {
    const practices = s.practice ? findSources(s.id, s.practice.chapter, 'practice') : [];
    return {
      ...s,
      ordinal: i + 1,
      lectures: s.lecture ? findSources(s.id, s.lecture.chapter, 'lecture', s.lecture.at) : [],
      practices,
      maxRank: practices.length > 0 || s.practicePlanned ? 2 : 1,
      unlocks: SPECS.filter((o) => o.requires.includes(s.id)).map((o) => o.id),
    };
  });
}

export const SKILLS: Skill[] = build();
export const SKILL_BY_ID = new Map(SKILLS.map((s) => [s.id, s]));

/** Skills taught by a chapter's lecture, in tree order. */
export function skillsForChapter(chapterId: string): Skill[] {
  return SKILLS.filter((s) => s.lecture?.chapter === chapterId);
}

// ---------------------------------------------------------------------------
// Progress. `watched(slug)` reads the chapter checkmarks.

export type SkillStatus = 'planned' | 'open' | 'next' | 'learned' | 'practiced';

export function skillStatus(skill: Skill, watched: (slug: string) => boolean): SkillStatus {
  if (skill.planned) return 'planned';
  const learned = skill.lectures.some((l) => watched(l.slug));
  if (learned) {
    return skill.practices.some((p) => watched(p.slug)) ? 'practiced' : 'learned';
  }
  const ready = skill.requires.every((r) => {
    const req = SKILL_BY_ID.get(r)!;
    return req.lectures.some((l) => watched(l.slug));
  });
  return ready ? 'next' : 'open';
}

export function rankOf(status: SkillStatus): number {
  return status === 'practiced' ? 2 : status === 'learned' ? 1 : 0;
}

// ---------------------------------------------------------------------------
// Layout of the tree, in px. Lanes stack top to bottom; tiles sit on a grid.

export const TILE = { w: 104, h: 134 };
export const GAP = { col: 48, row: 16 };
export const LANE = { head: 44, pad: 16, gap: 10 };

export interface LaneBox extends Lane {
  y: number;
  height: number;
  rows: number;
}

export interface TreeLayout {
  width: number;
  height: number;
  lanes: LaneBox[];
  pos: Map<string, { x: number; y: number }>;
  edges: { from: string; to: string; d: string }[];
}

export function layoutTree(): TreeLayout {
  const cols = Math.max(...SKILLS.map((s) => s.col)) + 1;
  const width = LANE.pad * 2 + cols * TILE.w + (cols - 1) * GAP.col;
  const lanes: LaneBox[] = [];
  let y = 0;
  for (const lane of LANES) {
    const inLane = SKILLS.filter((s) => s.lane === lane.id);
    const rows = Math.max(...inLane.map((s) => s.row)) + 1;
    const height = LANE.head + rows * TILE.h + (rows - 1) * GAP.row + LANE.pad;
    lanes.push({ ...lane, y, height, rows });
    y += height + LANE.gap;
  }
  const height = y - LANE.gap;

  const pos = new Map<string, { x: number; y: number }>();
  for (const s of SKILLS) {
    const lane = lanes.find((l) => l.id === s.lane)!;
    pos.set(s.id, {
      x: LANE.pad + s.col * (TILE.w + GAP.col),
      y: lane.y + LANE.head + s.row * (TILE.h + GAP.row),
    });
  }

  // Right-angle paths turn in the gap left of the target's column. Each source
  // feeding a gap gets its own vertical track, so lines from different
  // skills never run on top of each other.
  const tracks = new Map<string, number>();
  for (let col = 1; col < cols; col++) {
    const sources = [
      ...new Set(SKILLS.filter((s) => s.col === col).flatMap((s) => s.requires)),
    ].sort((a, b) => pos.get(a)!.y - pos.get(b)!.y);
    sources.forEach((id, i) => {
      tracks.set(`${col}:${id}`, Math.round((GAP.col * (i + 1)) / (sources.length + 1)));
    });
  }

  const edges = SKILLS.flatMap((s) =>
    s.requires.map((r) => {
      const a = pos.get(r)!;
      const b = pos.get(s.id)!;
      const x1 = a.x + TILE.w;
      const y1 = a.y + TILE.h / 2;
      const x2 = b.x;
      const y2 = b.y + TILE.h / 2;
      const xm = x2 - GAP.col + tracks.get(`${s.col}:${r}`)!;
      return { from: r, to: s.id, d: `M${x1} ${y1} H${xm} V${y2} H${x2}` };
    })
  );

  return { width, height, lanes, pos, edges };
}
