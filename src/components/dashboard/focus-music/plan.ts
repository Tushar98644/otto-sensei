export type Part = "keys" | "melody" | "bass" | "pad";

export type NoteEvent = {
  part: Part;
  // Seconds from the start of the music.
  time: number;
  midi: number;
  velocity: number;
  // Seconds the note sounds before it has died away.
  length: number;
  pan: number;
  detune: number;
};

export type Chord = { bass: number; pool: readonly number[] };

// F major: F G A Bb C D E as pitch classes.
export const SCALE: readonly number[] = [5, 7, 9, 10, 0, 2, 4];

// Rootless piano voicings over a soft root; no two notes a semitone or a minor ninth apart.
export const CHORDS = {
  Fmaj9: { bass: 41, pool: [53, 60, 64, 67, 69, 72] },
  Dm9: { bass: 38, pool: [53, 57, 60, 64, 69, 72] },
  Bbmaj9: { bass: 46, pool: [53, 57, 60, 62, 65, 69] },
  C9sus4: { bass: 48, pool: [53, 58, 62, 65, 67, 70] },
  Am7: { bass: 45, pool: [55, 60, 64, 67, 69, 72] },
  Gm9: { bass: 43, pool: [55, 58, 62, 65, 69, 74] },
} as const satisfies Record<string, Chord>;

export type ChordName = keyof typeof CHORDS;

const HOME: ChordName = "Fmaj9";

// Eight bars; the first choice is the theme, the others are calm substitutes for later loops.
export const PROGRESSION: readonly (readonly [ChordName, ...ChordName[]])[] = [
  ["Fmaj9"],
  ["Dm9", "Am7"],
  ["Bbmaj9"],
  ["C9sus4"],
  ["Bbmaj9", "Dm9"],
  ["Am7"],
  ["Gm9"],
  ["C9sus4", "Bbmaj9"],
];

export const TEMPO = { bpm: 62, beatsPerBar: 4, swing: 0.58 } as const;
export const BEAT_S = 60 / TEMPO.bpm;
export const BAR_S = BEAT_S * TEMPO.beatsPerBar;
export const BARS_PER_CYCLE = PROGRESSION.length;

export const FEEL = {
  timingJitterS: 0.018,
  rollS: 0.028,
  pedalS: 0.35,
  melodyLow: 70,
  melodyHigh: 82,
  substituteChance: 0.35,
} as const;

export const MUSIC = {
  volume: 0.63,
  fadeInS: 2.5,
  fadeOutS: 2.5,
  lookAheadS: 0.3,
  tickMs: 100,
  keysLevel: 0.2,
  melodyLevel: 0.2,
  bassLevel: 0.1,
  padLevel: 0.012,
  overtoneLevel: 0.25,
  attackS: 0.012,
  padAttackS: 1.6,
  padReleaseS: 1.8,
  padDetune: 7,
  padCutoffHz: 750,
  toneHz: 4200,
  dry: 0.72,
  wet: 0.3,
  reverbS: 3.2,
  reverbHighpassHz: 220,
} as const;

type Slot = number | readonly number[] | null;

// Eight swung eighth notes per bar; numbers point into the chord's voicing, low to high.
const PATTERNS: readonly { slots: readonly Slot[]; busy: number }[] = [
  { slots: [0, 2, 4, 3, 5, 4, 2, 3], busy: 1 },
  { slots: [0, 3, 4, 5, 4, 3, 2, 1], busy: 0.9 },
  { slots: [0, null, 2, 4, null, 3, 5, null], busy: 0.6 },
  { slots: [[0, 2], null, 4, null, 3, null, 5, 4], busy: 0.55 },
  { slots: [[0, 3], null, null, 4, [2, 5], null, null, null], busy: 0.3 },
  { slots: [0, null, null, 2, null, 4, null, null], busy: 0.2 },
];

// Each eight-bar phrase swells a little and settles at the end of each half.
const PHRASE = [0.95, 1, 1, 0.88, 0.95, 1, 0.97, 0.86] as const;

const SALT = { cycle: 0x9e37, bar: 0x85eb } as const;

export function midiToHz(note: number): number {
  return 440 * 2 ** ((note - 69) / 12);
}

export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomFor(...keys: number[]): () => number {
  let hash = 0x811c9dc5;
  for (const key of keys) {
    hash = Math.imul(hash ^ (key >>> 0), 0x01000193);
    hash ^= hash >>> 13;
  }
  return mulberry32(hash);
}

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

// Roughly bell-shaped in -1..1, so most nudges are small.
function wobble(rand: () => number): number {
  return (rand() + rand() + rand() - 1.5) / 1.5;
}

function pick<T>(items: readonly T[], rand: () => number): T {
  return items[Math.floor(rand() * items.length)] ?? (items[0] as T);
}

export function chordNotes(name: ChordName): number[] {
  const chord = CHORDS[name];
  return [chord.bass, ...chord.pool];
}

// High notes that sit on the chord without rubbing a semitone against anything under them.
export function melodyNotes(name: ChordName): number[] {
  const notes = chordNotes(name);
  const classes = new Set(notes.map((note) => note % 12));
  const out: number[] = [];
  for (let note = FEEL.melodyLow; note <= FEEL.melodyHigh; note += 1) {
    if (!classes.has(note % 12)) continue;
    if (notes.some((other) => Math.abs(note - other) % 12 === 1)) continue;
    out.push(note);
  }
  return out;
}

export type CyclePlan = {
  chords: ChordName[];
  melodyChance: number;
  density: number;
  level: number;
  pad: number;
};

export function cyclePlan(cycle: number, seed: number): CyclePlan {
  const rand = randomFor(seed, cycle, SALT.cycle);
  const chords = PROGRESSION.map(([theme, ...others]) => {
    const swap = rand() < FEEL.substituteChance;
    return cycle > 0 && swap && others.length > 0 ? pick(others, rand) : theme;
  });
  return {
    chords,
    melodyChance: cycle === 0 ? 0.15 : 0.2 + rand() * 0.4,
    density: cycle === 0 ? 0.5 : 0.35 + rand() * 0.55,
    level: 0.9 + rand() * 0.1,
    pad: 0.75 + rand() * 0.35,
  };
}

export function chordAt(bar: number, seed: number): ChordName {
  const cycle = Math.floor(bar / BARS_PER_CYCLE);
  return cyclePlan(cycle, seed).chords[bar - cycle * BARS_PER_CYCLE] ?? HOME;
}

// Swung eighths: every second one lands a little late.
export function slotOffset(slot: number): number {
  const beat = Math.floor(slot / 2);
  return (beat + (slot % 2 === 1 ? TEMPO.swing : 0)) * BEAT_S;
}

function choosePattern(rand: () => number, density: number, index: number): readonly Slot[] {
  const phraseEnd = index % 4 === 3;
  const options = PATTERNS.filter((pattern) => !phraseEnd || pattern.busy <= 0.3);
  const weights = options.map((pattern) => 1.15 - Math.abs(pattern.busy - density));
  let roll = rand() * weights.reduce((sum, weight) => sum + weight, 0);
  for (const [i, option] of options.entries()) {
    roll -= weights[i] ?? 0;
    if (roll <= 0) return option.slots;
  }
  return options[0]?.slots ?? [];
}

// Lower notes ring longer, like strings on a piano.
export function ringSeconds(midi: number): number {
  return clamp(4.2 - (midi - 48) * 0.07, 2.2, 4);
}

export function barEvents(bar: number, seed: number): NoteEvent[] {
  const cycle = Math.floor(bar / BARS_PER_CYCLE);
  const index = bar - cycle * BARS_PER_CYCLE;
  const plan = cyclePlan(cycle, seed);
  const name = plan.chords[index] ?? HOME;
  const chord = CHORDS[name];
  const rand = randomFor(seed, bar, SALT.bar);
  const start = bar * BAR_S;
  const end = start + BAR_S;
  const shape = (PHRASE[index] ?? 1) * plan.level;
  const events: NoteEvent[] = [];
  const pedal = (time: number, ring: number) => Math.min(ring, end + FEEL.pedalS - time);

  for (const midi of chord.pool.slice(0, 3)) {
    events.push({
      part: "pad",
      time: start,
      midi,
      velocity: plan.pad,
      length: BAR_S,
      pan: 0,
      detune: 0,
    });
  }

  const twoHits = rand() < 0.3;
  const bassAt = start + rand() * 0.015;
  const bassVelocity = clamp((0.78 + rand() * 0.14) * shape, 0.3, 1);
  const half = start + 2 * BEAT_S;
  const bassLength = twoHits ? half - bassAt + 0.1 : end + 0.2 - bassAt;
  events.push({
    part: "bass",
    time: bassAt,
    midi: chord.bass,
    velocity: bassVelocity,
    length: bassLength,
    pan: 0,
    detune: 0,
  });
  if (twoHits) {
    const velocity = clamp(bassVelocity * 0.65, 0.3, 1);
    events.push({
      part: "bass",
      time: half,
      midi: chord.bass,
      velocity,
      length: end + 0.2 - half,
      pan: 0,
      detune: 0,
    });
  }

  const pattern = choosePattern(rand, plan.density, index);
  const top = chord.pool.length - 1;
  const highest = Math.max(...pattern.flatMap((value) => (value === null ? [] : value)));
  // Sometimes the whole figure moves up one chord tone, when there is room above it.
  const lift = rand() < 0.25 && highest < top ? 1 : 0;
  for (const [slot, value] of pattern.entries()) {
    if (value === null) continue;
    const picks = typeof value === "number" ? [value] : value;
    const accent = slot === 0 ? 0.85 : slot % 2 === 0 ? 0.7 : 0.6;
    // A downbeat may land late but never early, so every note stays inside its own bar.
    const nudge = wobble(rand) * FEEL.timingJitterS;
    const base = start + slotOffset(slot) + (slot === 0 ? Math.abs(nudge) : nudge);
    for (const [k, poolIndex] of picks.entries()) {
      const midi = chord.pool[Math.min(top, poolIndex + lift)] ?? chord.pool[0];
      const time = base + k * FEEL.rollS * (0.7 + rand() * 0.6);
      const velocity = clamp(accent * (0.88 + rand() * 0.24) * shape * (k > 0 ? 0.85 : 1), 0.3, 1);
      const pan = clamp((midi - 62) / 28, -0.4, 0.4) + wobble(rand) * 0.05;
      const detune = (rand() - 0.5) * 6;
      events.push({
        part: "keys",
        time,
        midi,
        velocity,
        length: pedal(time, ringSeconds(midi)),
        pan,
        detune,
      });
    }
  }

  const notes = melodyNotes(name);
  if (rand() < plan.melodyChance && notes.length > 0) {
    const count = 1 + Math.floor(rand() * 3);
    const slots = [1, 2, 3, 4, 5, 6].filter(() => rand() < 0.5).slice(0, count);
    let at = Math.floor(rand() * notes.length);
    for (const slot of slots) {
      const midi = notes[at] ?? notes[0] ?? FEEL.melodyLow;
      const time = start + slotOffset(slot) + wobble(rand) * FEEL.timingJitterS;
      const velocity = clamp((0.5 + rand() * 0.22) * shape, 0.3, 1);
      const detune = (rand() - 0.5) * 6;
      const length = pedal(time, ringSeconds(midi) * 1.25);
      events.push({
        part: "melody",
        time,
        midi,
        velocity,
        length,
        pan: 0.22 + wobble(rand) * 0.1,
        detune,
      });
      at = clamp(at + Math.round(wobble(rand) * 1.5), 0, notes.length - 1);
    }
  }

  return events.sort((a, b) => a.time - b.time);
}

// Every event that starts in [from, to); back-to-back windows never repeat or miss a note.
export function eventsBetween(from: number, to: number, seed: number): NoteEvent[] {
  if (to <= from) return [];
  const first = Math.max(0, Math.floor(from / BAR_S));
  const last = Math.floor(to / BAR_S);
  const out: NoteEvent[] = [];
  for (let bar = first; bar <= last; bar += 1) {
    for (const event of barEvents(bar, seed)) {
      if (event.time >= from && event.time < to) out.push(event);
    }
  }
  return out;
}
