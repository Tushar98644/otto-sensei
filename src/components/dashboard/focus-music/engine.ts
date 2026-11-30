import { eventsBetween, midiToHz, mulberry32, MUSIC, type NoteEvent } from "./plan";

export type FocusMusicPlayer = { stop: () => void };

export type FocusMusic = {
  master: GainNode;
  // Plays every note that starts in [from, to) seconds of music time.
  schedule: (from: number, to: number) => void;
};

const PANS = [-0.4, -0.2, 0, 0.2, 0.4] as const;

function glide(param: AudioParam, to: number, at: number, seconds: number) {
  param.cancelScheduledValues(at);
  param.setValueAtTime(param.value, at);
  param.linearRampToValueAtTime(to, at + seconds);
}

// A made-up room: noise that fades over a few seconds and loses its highs as it goes.
function roomImpulse(ctx: BaseAudioContext, rand: () => number): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * MUSIC.reverbS);
  const buffer = ctx.createBuffer(2, length, rate);
  const predelay = Math.floor(rate * 0.012);
  const fall = 6.9 / (MUSIC.reverbS * rate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel);
    let smooth = 0;
    for (let i = predelay; i < length; i += 1) {
      const t = (i - predelay) / rate;
      const cutoffHz = 600 + 6400 * Math.exp(-t / 1.2);
      smooth += (1 - Math.exp((-2 * Math.PI * cutoffHz) / rate)) * (rand() * 2 - 1 - smooth);
      data[i] = smooth * Math.exp(-(i - predelay) * fall) * Math.min(1, t / 0.005);
    }
    // Unit energy, so the wet level is set by MUSIC.wet alone.
    const energy = Math.sqrt(data.reduce((sum, x) => sum + x * x, 0));
    for (let i = 0; i < length; i += 1) data[i] = (data[i] ?? 0) / energy;
  }
  return buffer;
}

// A strike, a quick drop, then a long fade to silence, the way a piano string dies away.
function strike(param: AudioParam, at: number, peak: number, length: number) {
  const settle = Math.min(0.3, length * 0.2);
  param.setValueAtTime(0, at);
  param.linearRampToValueAtTime(peak, at + MUSIC.attackS);
  param.exponentialRampToValueAtTime(peak * 0.45, at + MUSIC.attackS + settle);
  param.exponentialRampToValueAtTime(peak * 1e-4, at + length);
  param.setValueAtTime(0, at + length);
}

// Builds the whole sound on any context, live or offline, starting music time at `origin`.
export function buildFocusMusic(ctx: BaseAudioContext, seed: number, origin: number): FocusMusic {
  const master = ctx.createGain();
  master.gain.value = MUSIC.volume;

  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -10;
  limiter.knee.value = 4;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.25;
  master.connect(limiter).connect(ctx.destination);

  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = MUSIC.toneHz;
  tone.Q.value = 0;
  tone.connect(master);

  const dry = ctx.createGain();
  dry.gain.value = MUSIC.dry;
  dry.connect(tone);

  const wet = ctx.createGain();
  wet.gain.value = MUSIC.wet;
  wet.connect(tone);
  const reverb = ctx.createConvolver();
  reverb.normalize = false;
  reverb.buffer = roomImpulse(ctx, mulberry32(seed ^ 0x5eed));
  reverb.connect(wet);
  const send = ctx.createBiquadFilter();
  send.type = "highpass";
  send.frequency.value = MUSIC.reverbHighpassHz;
  send.connect(reverb);

  const voices = ctx.createGain();
  voices.connect(dry);
  voices.connect(send);

  const panners = PANS.map((pan) => {
    const node = ctx.createStereoPanner();
    node.pan.value = pan;
    node.connect(voices);
    return node;
  });
  const panner = (pan: number) => panners[Math.round(((pan + 0.4) / 0.8) * 4)] ?? voices;

  const padFilters = [0, 4].map((index) => {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = MUSIC.padCutoffHz;
    filter.Q.value = 0;
    filter.connect(panners[index] ?? voices);
    return filter;
  });

  // The second and third harmonics, which fade faster than the fundamental for a soft, felted tone.
  const overtones = ctx.createPeriodicWave([0, 0, 0, 0], [0, 0, 1, 0.35]);

  function voice(
    wave: "sine" | "triangle" | "overtones",
    hz: number,
    detune: number,
    out: AudioNode,
    at: number,
    end: number,
  ) {
    const osc = ctx.createOscillator();
    if (wave === "overtones") osc.setPeriodicWave(overtones);
    else osc.type = wave;
    osc.frequency.value = hz;
    osc.detune.value = detune;
    const env = ctx.createGain();
    env.gain.value = 0;
    osc.connect(env).connect(out);
    osc.onended = () => env.disconnect();
    osc.start(at);
    osc.stop(end);
    return env.gain;
  }

  function play(note: NoteEvent, at: number) {
    const hz = midiToHz(note.midi);
    if (note.part === "pad") {
      const level = MUSIC.padLevel * note.velocity;
      const end = at + note.length + MUSIC.padReleaseS;
      for (const [i, filter] of padFilters.entries()) {
        const gain = voice(
          "triangle",
          hz,
          i === 0 ? -MUSIC.padDetune : MUSIC.padDetune,
          filter,
          at,
          end + 0.05,
        );
        gain.setValueAtTime(0, at);
        gain.linearRampToValueAtTime(level, at + MUSIC.padAttackS);
        gain.setValueAtTime(level, at + note.length);
        gain.linearRampToValueAtTime(0, end);
      }
      return;
    }
    const level =
      note.part === "bass"
        ? MUSIC.bassLevel
        : note.part === "melody"
          ? MUSIC.melodyLevel
          : MUSIC.keysLevel;
    const peak = level * note.velocity ** 1.6;
    const out = note.part === "bass" ? dry : panner(note.pan);
    const end = at + note.length;
    strike(voice("sine", hz, note.detune, out, at, end + 0.02), at, peak, note.length);
    const shine =
      MUSIC.overtoneLevel * (0.5 + note.velocity / 2) * (note.part === "bass" ? 0.6 : 1);
    const shineLength = Math.max(0.4, note.length * 0.4);
    strike(
      voice("overtones", hz, note.detune, out, at, at + shineLength + 0.02),
      at,
      peak * shine,
      shineLength,
    );
  }

  return {
    master,
    schedule(from, to) {
      for (const note of eventsBetween(from, to, seed)) play(note, origin + note.time);
    },
  };
}

// Soft piano chords and a felt melody over a quiet pad, written live from a seed so no two visits match.
export function startFocusMusic(ctx: AudioContext): FocusMusicPlayer {
  const origin = ctx.currentTime + 0.05;
  const music = buildFocusMusic(ctx, Math.floor(Math.random() * 2 ** 32), origin);
  music.master.gain.setValueAtTime(0, origin);
  music.master.gain.linearRampToValueAtTime(MUSIC.volume, origin + MUSIC.fadeInS);

  let until = 0;
  let timer: number | undefined;
  let stopped = false;

  // Writes the next few hundred milliseconds of notes ahead of the audio clock.
  function tick() {
    const now = ctx.currentTime - origin;
    if (until < now) until = now;
    const to = now + MUSIC.lookAheadS;
    if (to > until) {
      music.schedule(until, to);
      until = to;
    }
    timer = window.setTimeout(tick, MUSIC.tickMs);
  }

  // A hidden tab needs no sound, so the audio thread sleeps until it shows again.
  function onVisibility() {
    window.clearTimeout(timer);
    if (document.hidden) {
      void ctx.suspend().catch(() => {});
    } else {
      void ctx.resume().catch(() => {});
      tick();
    }
  }

  document.addEventListener("visibilitychange", onVisibility);
  if (document.hidden) onVisibility();
  else tick();

  return {
    stop() {
      if (stopped) return;
      stopped = true;
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(timer);
      const fade = ctx.state === "running" ? MUSIC.fadeOutS : 0;
      glide(music.master.gain, 0, ctx.currentTime, fade);
      window.setTimeout(() => void ctx.close().catch(() => {}), fade * 1000 + 100);
    },
  };
}
