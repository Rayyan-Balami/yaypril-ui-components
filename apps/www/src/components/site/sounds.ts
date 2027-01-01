/**
 * The voice and the noises of the mascot. They are made while they play, so there are no files to
 * load. Only what someone does to it is heard, never what it does by itself.
 */
import { useLocalStorage } from "@/hooks/ui/use-local-storage";

/** Seconds of silence after which the browser can let go of the speakers. */
const IDLE = 3;

const on = useLocalStorage("mascot-sound", true);
let aloud = false;
let context: AudioContext | undefined;
let out: AudioNode;
let hiss: AudioBuffer;
let idle = 0;
/** What is playing, to be able to cut it short. */
const playing = new Map<AudioScheduledSourceNode, GainNode>();

export const isOn = () => on.value;
export function turn(value: boolean) {
  on.set(value);
  if (!value) hush();
}

/** Whether what comes next was asked for by someone. */
export function listen(value: boolean) {
  aloud = value;
}

/** A browser allows sound from the first press on, so this is called with every press. */
export function wake() {
  if (!on.value) return;
  if (!context) {
    context = new AudioContext();
    const loudness = new GainNode(context, { gain: 0.3 });
    out = new DynamicsCompressorNode(context, { threshold: -18, ratio: 6 });
    out.connect(loudness).connect(context.destination);
    hiss = context.createBuffer(1, context.sampleRate, context.sampleRate);
    const samples = hiss.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }
  void context.resume();
}

/** The speakers for so many seconds, if it may be heard now. */
function speakers(seconds: number) {
  if (!on.value || !aloud || !context || document.hidden) return;
  // Before the first press is over, sounds would wait and then all come at once.
  if (context.state !== "running" && !navigator.userActivation?.hasBeenActive)
    return;
  if (context.state !== "running") void context.resume();
  clearTimeout(idle);
  idle = window.setTimeout(
    () => void context?.suspend(),
    (seconds + IDLE) * 1000,
  );
  return context;
}

/** Slides from one pitch to another. */
function bend(
  pitch: AudioParam,
  from: number,
  to: number,
  at: number,
  seconds: number,
) {
  pitch.setValueAtTime(from, at);
  pitch.exponentialRampToValueAtTime(to, at + seconds);
}

/** Moves a pitch up and down by so many hertz, so many times a second. */
function sway(pitch: AudioParam, hertz: number, frequency: number) {
  const { context } = out;
  const wave = new OscillatorNode(context, { frequency });
  wave.connect(new GainNode(context, { gain: hertz })).connect(pitch);
  return wave;
}

/** Noise without an end. */
const noise = (playbackRate = 1) =>
  new AudioBufferSourceNode(out.context, {
    buffer: hiss,
    loop: true,
    playbackRate,
  });

/** Starts it, gets it to its loudness at once, and lets it fade over its second half. */
function start(
  source: AudioScheduledSourceNode,
  last: AudioNode,
  { seconds, volume = 0.5, delay = 0 }: Shape,
) {
  const at = last.context.currentTime + delay;
  const gain = new GainNode(last.context, { gain: 0 });
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(volume, at + Math.min(0.012, seconds / 4));
  gain.gain.setValueAtTime(volume, at + seconds / 2);
  gain.gain.exponentialRampToValueAtTime(0.001, at + seconds);
  last.connect(gain).connect(out);
  source.start(at);
  source.stop(at + seconds);
  playing.set(source, gain);
  source.onended = () => {
    playing.delete(source);
    gain.disconnect();
  };
}

type Shape = { seconds: number; volume?: number; delay?: number };
type Tone = Shape & {
  from: number;
  to?: number;
  type?: OscillatorType;
  /** Goes up and down by so many hertz, so many times a second. */
  wobble?: number;
  rate?: number;
};

/** A note that slides from one pitch to another. */
function tone({
  from,
  to = from,
  type = "triangle",
  wobble = 0,
  rate = 8,
  ...shape
}: Tone) {
  const { seconds, delay = 0 } = shape;
  const context = speakers(delay + seconds);
  if (!context) return;
  const at = context.currentTime + delay;
  const note = new OscillatorNode(context, { type, frequency: from });
  bend(note.frequency, from, to, at, seconds);
  if (wobble) {
    const wave = sway(note.frequency, wobble, rate);
    wave.start(at);
    wave.stop(at + seconds);
  }
  // A small speaker in a small robot.
  const box = new BiquadFilterNode(context, { frequency: 2600 });
  start(note, note.connect(box), shape);
}

/** Air: noise around a pitch, which slides too. */
function air({
  from,
  to = from,
  ...shape
}: Shape & { from: number; to?: number }) {
  const { seconds, delay = 0 } = shape;
  const context = speakers(delay + seconds);
  if (!context) return;
  const band = new BiquadFilterNode(context, { type: "bandpass", Q: 0.8 });
  bend(band.frequency, from, to, context.currentTime + delay, seconds);
  const source = noise();
  start(source, source.connect(band), shape);
}

/** Cuts everything short, without a click. */
export function hush() {
  for (const [source, { gain, context }] of playing) {
    const now = context.currentTime;
    gain.cancelScheduledValues(now);
    gain.setTargetAtTime(0, now, 0.015);
    source.stop(now + 0.08);
  }
  jet(0);
}

// The mascot stands still while its page is hidden, so nothing else would end them.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) hush();
});

let engine:
  | {
      sources: AudioScheduledSourceNode[];
      gain: GainNode;
      roar: BiquadFilterNode;
    }
  | undefined;
let cooling = 0;

/**
 * The jetpack, from off at 0 to full at 1, told again with every frame. It is only air, as a fire
 * is: a deep rumble, a warm roar that opens up with the power, and a little hiss on top.
 */
export function jet(power: number) {
  const context = power ? speakers(0.5) : undefined;
  if (!context) {
    if (!engine || cooling) return;
    const { sources, gain } = engine;
    gain.gain.setTargetAtTime(0, gain.context.currentTime, 0.09);
    cooling = window.setTimeout(() => {
      for (const source of sources) source.stop();
      gain.disconnect();
      engine = undefined;
      cooling = 0;
    }, 600);
    return;
  }
  clearTimeout(cooling);
  cooling = 0;
  if (!engine) {
    const gain = new GainNode(context, { gain: 0 });
    /** Each at a speed of its own, so they never repeat together. */
    const burn = (
      speed: number,
      volume: number,
      options: BiquadFilterOptions,
    ) => {
      const source = noise(speed);
      const filter = new BiquadFilterNode(context, options);
      source
        .connect(filter)
        .connect(new GainNode(context, { gain: volume }))
        .connect(gain);
      return { source, filter };
    };
    const rumble = burn(0.37, 2.4, { type: "lowpass", frequency: 130 });
    const roar = burn(0.71, 1.8, { type: "lowpass", frequency: 300, Q: 0.3 });
    const top = burn(1, 0.012, { type: "highpass", frequency: 3200 });
    // It flutters softly, like a flame in the wind.
    const flutter = sway(roar.filter.frequency, 90, 7);
    gain.connect(out);
    const sources = [rumble.source, roar.source, top.source, flutter];
    for (const source of sources) source.start();
    engine = { sources, gain, roar: roar.filter };
  }
  const now = context.currentTime;
  engine.gain.gain.setTargetAtTime(power * 0.6, now, 0.07);
  engine.roar.frequency.setTargetAtTime(260 + 540 * power, now, 0.1);
}

const near = (pitch: number) => pitch * (0.94 + Math.random() * 0.12);

/** Grabbed: "bip?" */
export function bip() {
  tone({
    type: "square",
    from: near(520),
    to: 560,
    seconds: 0.07,
    volume: 0.4,
  });
  tone({
    type: "square",
    from: 640,
    to: near(980),
    seconds: 0.13,
    volume: 0.4,
    delay: 0.08,
  });
}
/** Pulls at the hand, higher the longer it lasts, from 0 to 1. */
export function strain(effort: number) {
  const pitch = near(105 + 130 * effort);
  tone({
    type: "sawtooth",
    from: pitch,
    to: pitch * 1.5,
    seconds: 0.2,
    volume: 0.3,
    wobble: 14,
    rate: 38,
  });
}
/** Comes loose. */
export function pop() {
  tone({ type: "sine", from: 260, to: near(900), seconds: 0.09, volume: 0.6 });
}
export function squeak() {
  tone({
    from: near(1100),
    to: 1500,
    seconds: 0.22,
    volume: 0.25,
    wobble: 60,
    rate: 24,
  });
}
/** Out of breath. */
export function sigh() {
  tone({ from: near(360), to: 170, seconds: 0.5, volume: 0.35 });
  air({ from: 1500, to: 500, seconds: 0.5, volume: 0.12 });
}
/** Dizzy: "wuuu" */
export function wuuu(delay = 0) {
  tone({
    from: near(330),
    to: 230,
    seconds: 1.2,
    volume: 0.35,
    wobble: 45,
    rate: 5,
    delay,
  });
}
/** Angry: "hmph" */
export function hmph(delay = 0) {
  tone({
    type: "sawtooth",
    from: near(190),
    to: 120,
    seconds: 0.14,
    volume: 0.32,
    delay,
  });
  tone({
    type: "sawtooth",
    from: near(150),
    to: 85,
    seconds: 0.26,
    volume: 0.32,
    delay: delay + 0.18,
  });
}
export function boing() {
  tone({
    type: "sine",
    from: near(180),
    to: 330,
    seconds: 0.45,
    volume: 0.5,
    wobble: 50,
    rate: 14,
  });
}
/** Falls for so many seconds. */
export function whistle(seconds: number) {
  tone({
    type: "sine",
    from: near(1500),
    to: 320,
    seconds: Math.max(0.15, seconds),
    volume: 0.28,
    wobble: 12,
    rate: 9,
  });
}
/** Lands, with a force from 0 to 1. */
export function thud(force: number) {
  tone({
    type: "sine",
    from: near(210 - 90 * force),
    to: 42,
    seconds: 0.16 + 0.24 * force,
    volume: 0.4 + 0.6 * force,
  });
  air({ from: 900, to: 160, seconds: 0.08 + 0.2 * force, volume: 0.7 * force });
}
/** The head, or the board, which rings a little, against something hard. */
export function clack(force: number, head: boolean) {
  const volume = 0.1 + 0.5 * Math.min(1, force);
  const pitch = near(head ? 620 : 1050);
  tone({ from: pitch, to: pitch * 0.6, seconds: head ? 0.05 : 0.12, volume });
  air({ from: 2400, seconds: 0.03, volume: volume * 0.8 });
}
export function hop() {
  tone({ type: "sine", from: near(290), to: 640, seconds: 0.15, volume: 0.45 });
}
/** Something goes by. */
export function whoosh(seconds: number, from = 300, to = 1600) {
  air({ from, to, seconds, volume: 0.5 });
}
/** Hovers past: a soft hum, with a little air under it. */
export function glide(seconds: number, from: number, to: number) {
  tone({ type: "sine", from, to, seconds, volume: 0.2, wobble: 9, rate: 13 });
  air({ from: from * 2, to: to * 2, seconds, volume: 0.06 });
}
export function sink() {
  tone({ from: near(480), to: 130, seconds: 0.4, volume: 0.35 });
}
/** The ufo. */
export function hum(seconds: number) {
  tone({
    type: "sine",
    from: 520,
    to: near(620),
    seconds,
    volume: 0.22,
    wobble: 70,
    rate: 6,
  });
}
/** Back in its place: two happy notes. */
export function home() {
  tone({ from: 660, seconds: 0.11, volume: 0.35 });
  tone({ from: 990, seconds: 0.24, volume: 0.35, delay: 0.11 });
}
