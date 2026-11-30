import { describe, expect, it } from "vitest";
import {
  BAR_S,
  BARS_PER_CYCLE,
  barEvents,
  BEAT_S,
  chordAt,
  chordNotes,
  CHORDS,
  cyclePlan,
  eventsBetween,
  FEEL,
  melodyNotes,
  midiToHz,
  MUSIC,
  PROGRESSION,
  ringSeconds,
  SCALE,
  slotOffset,
  TEMPO,
  type ChordName,
} from "./plan";

const SEEDS = [1, 42, 2026, 0xdeadbeef];
const NAMES = Object.keys(CHORDS) as ChordName[];
const inKey = (midi: number) => SCALE.includes(midi % 12);
const rubs = (notes: number[]) =>
  notes.some((low) => notes.some((high) => high > low && (high - low) % 12 === 1));

describe("focus music plan", () => {
  it("turns MIDI notes into pitches", () => {
    expect(midiToHz(69)).toBe(440);
    expect(midiToHz(57)).toBeCloseTo(220);
    expect(midiToHz(53)).toBeCloseTo(174.61, 2);
  });

  it("voices every chord in F major with no semitone rubs", () => {
    for (const name of NAMES) {
      const notes = chordNotes(name);
      expect(notes.every(inKey)).toBe(true);
      expect(rubs(notes)).toBe(false);
      expect(CHORDS[name].pool).toHaveLength(6);
      expect([...CHORDS[name].pool].sort((a, b) => a - b)).toEqual([...CHORDS[name].pool]);
    }
  });

  it("gives every chord a few high melody notes that belong to it", () => {
    for (const name of NAMES) {
      const melody = melodyNotes(name);
      const classes = chordNotes(name).map((note) => note % 12);
      expect(melody.length).toBeGreaterThanOrEqual(3);
      for (const note of melody) {
        expect(classes).toContain(note % 12);
        expect(note).toBeGreaterThanOrEqual(FEEL.melodyLow);
        expect(note).toBeLessThanOrEqual(FEEL.melodyHigh);
        expect(rubs([...chordNotes(name), note])).toBe(false);
      }
    }
  });

  it("plays slowly, with a gentle swing", () => {
    expect(TEMPO.bpm).toBeGreaterThanOrEqual(56);
    expect(TEMPO.bpm).toBeLessThanOrEqual(68);
    expect(slotOffset(0)).toBe(0);
    expect(slotOffset(2)).toBeCloseTo(BEAT_S);
    expect(slotOffset(1)).toBeGreaterThan(BEAT_S / 2);
    expect(slotOffset(7)).toBeLessThan(BAR_S);
  });

  it("opens every visit on the theme and varies later loops", () => {
    for (const seed of SEEDS) {
      expect(cyclePlan(0, seed).chords).toEqual(PROGRESSION.map(([theme]) => theme));
      const loops = new Set(
        Array.from({ length: 12 }, (_, cycle) => cyclePlan(cycle, seed).chords.join()),
      );
      expect(loops.size).toBeGreaterThan(1);
      for (let bar = 0; bar < BARS_PER_CYCLE * 12; bar += 1) {
        expect(PROGRESSION[bar % BARS_PER_CYCLE]).toContain(chordAt(bar, seed));
      }
    }
  });

  it("keeps every note of every bar in key and on the bar's chord", () => {
    for (const seed of SEEDS) {
      for (let bar = 0; bar < BARS_PER_CYCLE * 6; bar += 1) {
        const name = chordAt(bar, seed);
        const allowed = new Set([...chordNotes(name), ...melodyNotes(name)]);
        const events = barEvents(bar, seed);
        expect(events.every((event) => allowed.has(event.midi))).toBe(true);
        expect(events.every((event) => inKey(event.midi))).toBe(true);
        expect(rubs(events.map((event) => event.midi))).toBe(false);
      }
    }
  });

  it("humanises timing and touch within tight bounds", () => {
    for (const seed of SEEDS) {
      for (let bar = 0; bar < BARS_PER_CYCLE * 3; bar += 1) {
        const start = bar * BAR_S;
        for (const event of barEvents(bar, seed)) {
          expect(event.time).toBeGreaterThanOrEqual(start);
          expect(event.time).toBeLessThan(start + BAR_S);
          expect(event.velocity).toBeGreaterThanOrEqual(0.3);
          expect(event.velocity).toBeLessThanOrEqual(1.1);
          expect(Math.abs(event.detune)).toBeLessThanOrEqual(3);
          expect(Math.abs(event.pan)).toBeLessThanOrEqual(0.5);
          if (event.part === "pad") continue;
          expect(event.length).toBeGreaterThanOrEqual(0.5);
          // Rings no further than a pedal change past the bar, so chords never smear together.
          expect(event.time + event.length).toBeLessThanOrEqual(start + BAR_S + FEEL.pedalS + 1e-9);
        }
        const keys = barEvents(bar, seed).filter((event) => event.part === "keys");
        for (const event of keys) {
          const nearest = Math.min(
            ...Array.from({ length: 8 }, (_, slot) =>
              Math.abs(event.time - start - slotOffset(slot)),
            ),
          );
          expect(nearest).toBeLessThan(FEEL.timingJitterS + 2 * FEEL.rollS);
        }
      }
    }
  });

  it("never sounds mechanical: the same bar differs by seed, and each seed repeats exactly", () => {
    const a = barEvents(9, 1);
    expect(barEvents(9, 1)).toEqual(a);
    expect(barEvents(9, 2)).not.toEqual(a);
    const times = barEvents(9, 1)
      .filter((event) => event.part === "keys")
      .map((event) => (event.time - 9 * BAR_S) % (BEAT_S / 2));
    expect(new Set(times.map((time) => time.toFixed(4))).size).toBeGreaterThan(1);
  });

  it("schedules each note exactly once across back-to-back windows", () => {
    const seed = 7;
    const whole = eventsBetween(0, 60, seed);
    const windows: typeof whole = [];
    for (let from = 0; from < 60; from += 0.1)
      windows.push(...eventsBetween(from, Math.min(60, from + 0.1), seed));
    expect(windows).toEqual(whole);
    expect(whole.length).toBeGreaterThan(60);
    expect(eventsBetween(5, 5, seed)).toEqual([]);
  });

  it("never leaves a bar empty, and a pad and bass hold every chord", () => {
    for (const seed of SEEDS) {
      for (let bar = 0; bar < BARS_PER_CYCLE * 4; bar += 1) {
        const parts = barEvents(bar, seed).map((event) => event.part);
        expect(parts.filter((part) => part === "pad")).toHaveLength(3);
        expect(parts).toContain("bass");
        expect(parts.filter((part) => part === "keys").length).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("lets low notes ring longer than high ones, 2 to 4 seconds", () => {
    expect(ringSeconds(50)).toBeGreaterThan(ringSeconds(72));
    for (let midi = 36; midi <= 84; midi += 1) {
      expect(ringSeconds(midi)).toBeGreaterThanOrEqual(2);
      expect(ringSeconds(midi)).toBeLessThanOrEqual(4);
    }
  });

  it("stays light on the CPU and fades in and out gently", () => {
    expect(MUSIC.tickMs).toBeLessThanOrEqual(150);
    expect(MUSIC.lookAheadS * 1000).toBeGreaterThan(MUSIC.tickMs * 2);
    expect(MUSIC.wet).toBeGreaterThanOrEqual(0.25);
    expect(MUSIC.wet).toBeLessThanOrEqual(0.35);
    for (const fade of [MUSIC.fadeInS, MUSIC.fadeOutS]) {
      expect(fade).toBeGreaterThanOrEqual(2);
      expect(fade).toBeLessThanOrEqual(3);
    }
  });
});
