/** An eye is five points around its middle, so any one can turn into any other. */
const line = (x: number, y: number) => [
  -x,
  -y,
  -x / 2,
  -y / 2,
  0,
  0,
  x / 2,
  y / 2,
  x,
  y,
];
const ARCH = [-2.4, 1.25, -1.2, -0.25, 0, -0.75, 1.2, -0.25, 2.4, 1.25];
const RIGHT = [-1.3, -2.55, 0, -1.275, 1.3, 0, 0, 1.275, -1.3, 2.55];
const LEFT = RIGHT.map((n, i) => (i % 2 ? n : -n));
const CROSS = [-1.9, -1.9, 1.9, 1.9, 0, 0, 1.9, -1.9, -1.9, 1.9];
const mood = (width: number, left: number[], right = left) => [
  ...left,
  ...right,
  width,
];
/** The left eye, the right eye, and how thick they are. The same as in favicon.svg. */
const MOODS = {
  own: mood(2.6, line(1, 2.15)),
  ahead: mood(2.6, line(0, 2.15)),
  happy: mood(2.3, ARCH),
  wink: mood(2.6, line(0, 2.15), line(2.2, 0)),
  wide: mood(4.2, line(0, 0.85)),
  excited: mood(2.3, RIGHT, LEFT),
  chill: mood(2.6, line(1.75, 0)),
  slash: mood(2.6, line(-1, 2.15)),
  dizzy: mood(2, CROSS),
  scared: mood(2.6, line(-1.7, 1.2), line(1.7, 1.2)),
  angry: mood(2.6, line(1.7, 1.2), line(-1.7, 1.2)),
};
type Mood = keyof typeof MOODS;
/** One eye as a path, `x` being its middle. */
const path = (eye: number[], x: number) =>
  `M${[0, 2, 4, 6, 8].map((i) => `${eye[i] + x} ${eye[i + 1] + 9.75}`).join("L")}`;

/** What it looks like while it stands there. Mostly like the logo. */
const IDLE: Mood[] = ["own", "own", "own", "slash", "wink", "chill", "happy"];

/** Seconds between tricks of its own. Long, as someone is reading beside it. */
const REST = [20, 40] as const;
/** How high the ufo hovers, just over its head, and how small its passenger is. */
const HOVER = 30;
const SEATED = 0.4;
/** How fast it falls, in units a second squared, and how much of that a bounce keeps. */
const GRAVITY = 2400;
const BOUNCE = 0.45;
/** How slow a hit has to be to stop it. */
const STOP = 60;
/** How hard a landing has to be to take the head off. */
const BREAK = 650;
/** How high the head sits on the board, with its bottom that much above the ground. */
const SEAT = 9.5;
/** Pixels a press may move, and seconds it may last, and still be a click. */
const SLOP = 5;
const PRESS = 0.25;
/** How far it has to be pulled before it lets go of its place, and how much it gives until then. */
const GRIP = 80;
const GIVE = 0.25;
/** Seconds it can be held before it breaks free. */
const PATIENCE = [6, 9] as const;
/** As fast as it can be thrown, in units a second. */
const THROW = 2600;
/** Out of the window from its edge, with all of it. */
const OUT = 36;
/** Seconds between two pictures in the tab, which are only drawn while something moves. */
const TAB = 0.1;
/** Milliseconds between two frames while it only looks around, which does not need them all. */
const CALM = 30;
/** Seconds it goes on in the tab after someone left it. Then a forgotten tab costs nothing. */
const AWAY = 60;
/** Seconds the pointer has to be still before it looks around by itself. */
const BORED = 3;
/** Seconds a blink takes, and between two. */
const BLINK = 0.18;
const OPEN = 4;
/** Pixels to the pointer at which it looks as far as it can. */
const FAR = 240;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);
const random = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T>(from: readonly T[]) =>
  from[Math.floor(Math.random() * from.length)];
/** The time in so many seconds. */
const after = (seconds: number) => performance.now() + seconds * 1000;
/** For a `p` from 0 to 1: slow at both ends, slow at the end, and up and back down. */
const ease = (p: number) => p * p * (3 - 2 * p);
const settle = (p: number) => 1 - (1 - p) ** 3;
const arc = (p: number) => 4 * p * (1 - p);

/** How much of the way to go in this time, so it slows down as it gets there. */
const share = (seconds: number, speed: number) =>
  1 - Math.exp(-seconds * speed);
/** Somewhere to look, in any direction: mostly a real glance, at times nearly straight ahead. */
const anywhere = () => {
  const angle = random(0, 2 * Math.PI);
  const far = Math.random() < 0.3 ? random(0, 0.2) : random(0.4, 1);
  return { x: far * Math.cos(angle), y: far * Math.sin(angle) };
};

/** Seconds until something thrown up at this speed, from this height, is on the ground. */
const airtime = (speed: number, height: number) =>
  (speed + Math.sqrt(speed ** 2 + 2 * GRAVITY * height)) / GRAVITY;
const radians = (degrees: number) => (degrees * Math.PI) / 180;

/** How much higher something has to be, turned like this, to stand on a corner. */
const corner = (degrees: number, width: number, height: number) => {
  const angle = radians(degrees);
  const tall =
    height * Math.abs(Math.cos(angle)) + width * Math.abs(Math.sin(angle));
  return (tall - height) / 2;
};

/** The head or the board while it bounces: `y` is above the floor, `turn` in degrees. */
class Piece {
  turn = 0;
  speedY = 0;
  lies = false;
  /** How long it is in the air, and how long it will be. */
  #air = 0;
  #time = 1;
  /** It turns from one angle to the next until it is down, and rocks to one side on the way. */
  #from = 0;
  #to = 0;
  #rock = 0;

  constructor(
    public x: number,
    public y: number,
    public speedX: number,
  ) {}

  /** Up at this speed, to come down at this angle. */
  launch(speed: number, to = this.turn, rock = 0) {
    this.lies = false;
    this.speedY = speed;
    this.#air = 0;
    this.#time = Math.max(0.05, airtime(speed, this.y));
    this.#from = this.turn;
    this.#to = to;
    this.#rock = rock;
  }

  move(seconds: number, left: number, right: number) {
    this.x += this.speedX * seconds;
    if (this.x < left || this.x > right) {
      this.x = clamp(this.x, left, right);
      this.speedX *= -0.6;
    }
    if (this.lies) {
      this.speedX *= Math.exp(-seconds * 9);
      return;
    }
    this.speedY -= GRAVITY * seconds;
    this.y += this.speedY * seconds;
    this.#air += seconds;
    const p = Math.min(1, this.#air / this.#time);
    this.turn =
      this.#from +
      (this.#to - this.#from) * p +
      this.#rock * Math.sin(Math.PI * p);
    if (this.y > 0 || this.speedY > 0) return;
    const speed = -this.speedY;
    this.y = 0;
    this.turn = this.#to;
    this.speedX *= 0.7;
    const way = -Math.sign(this.#rock) || pick([-1, 1]);
    this.launch(speed * BOUNCE, this.turn, way * Math.min(12, speed * 0.01));
    if (speed < STOP) {
      this.lies = true;
      this.speedY = 0;
    }
  }
}

/** The next angle to come down at after so many turns: on its feet, on a side or on its head. */
const tumble = (turn: number, turns: number) =>
  360 * (Math.round(turn / 360) + turns) + pick([0, 0, 0, 90, -90, 180]);

/** Each `yield` waits for the next frame, and gives the seconds since the last one. */
type Move = Generator<undefined, void, number>;

/** Calls `step` every frame for so many seconds, with how far along it is and the time. */
function* over(
  seconds: number,
  step: (p: number, time: number) => void = () => {},
): Move {
  for (let time = 0; time < seconds; ) {
    time += yield;
    step(Math.min(time / seconds, 1), time);
  }
}

/** Its pose in the logo, in units of the logo, which is 28 tall. A move changes some of it. */
const STANDING = {
  /** To the right, and above the ground, or below it when hiding. */
  x: 0,
  lift: 0,
  scale: 1,
  squash: 0,
  /** Turns all of it around its middle, in degrees. */
  turn: 0,
  /** Leans the head and the board, each around its own middle. */
  lean: 0,
  /** The head and the board by themselves. */
  headX: 0,
  headLift: 0,
  headTurn: 0,
  boardLift: 0,
  boardTurn: 0,
  mood: "own" as Mood,
  /** Where the eyes look, from -1 to 1. */
  lookX: 0,
  lookY: 0,
};

type Trick = "slide" | "rocket" | "ufo" | "fall" | "flip" | "hide" | "hop";

const calm = matchMedia("(prefers-reduced-motion: reduce)");
const dark = matchMedia("(prefers-color-scheme: dark)");

type Parts = Record<string, SVGElement>;
const partsOf = (root: Element): Parts =>
  Object.fromEntries(
    [...root.querySelectorAll<SVGElement>("[data-part]")].map((part) => [
      part.dataset.part,
      part,
    ]),
  );

export class Mascot extends HTMLElement {
  /** Each with how it feels afterwards. */
  #tricks: Record<Trick, [() => Move, Mood]> = {
    slide: [() => this.#slide(), "happy"],
    rocket: [() => this.#rocket(), "excited"],
    ufo: [() => this.#ufo(), "dizzy"],
    fall: [() => this.#fall(), "dizzy"],
    flip: [() => this.#flip(), "dizzy"],
    hide: [() => this.#hide(), "scared"],
    hop: [() => this.#hop(), "excited"],
  };
  #life?: Move;
  /** Where it is held, in units from its place. */
  #held?: { x: number; y: number };
  /** The one to do next, and how many it did of its own list. */
  #next?: Trick;
  #turn = 0;
  #stop?: AbortController;

  #parts = partsOf(this);
  /** A copy of it for the tab, outside the page. */
  #copy = this.#svg.cloneNode(true) as SVGElement;
  #copied = partsOf(this.#copy);
  #pose = { ...STANDING };
  /** The eyes follow the pose, the head follows the eyes, and one mood turns into the next. */
  #look = { x: 0, y: 0 };
  #head = { x: 0, y: 0 };
  #eyes = MOODS.own;
  /** How far they are open, and when it blinks next. */
  #open = 1;
  #blink = 0;
  #pointer = { x: 0, y: 0, moved: Number.NEGATIVE_INFINITY };
  #busy = false;
  /** Whether it moves, and whether the tab should show that. */
  #moves = true;
  #shows = true;
  /** When it has something to do again. It sleeps until then, or until it is woken. */
  #until = 0;
  #wake = () => {};

  /** Does this as soon as it stands still. */
  play(trick: Trick) {
    this.#next = trick;
    this.#wake();
  }

  constructor() {
    super();
    for (const name of ["beam", "ufo", "dust", "flame"])
      this.#copied[name].remove();
  }

  connectedCallback() {
    this.#stop = new AbortController();
    const { signal } = this.#stop;

    let last = 0;
    let shown = 0;
    let showing = false;
    const frame = (now: number) => {
      const seconds = last ? clamp((now - last) / 1000, 0, 0.1) : 0;
      last = now;
      this.#life?.next(seconds);
      this.#draw(seconds);
      shown += seconds;
      // At once when it is over, so it ends as it should. Ticks may come a little early.
      if (this.#shows ? shown > TAB * 0.9 : showing) {
        showing = this.#shows;
        shown = 0;
        this.#showInTab();
      }
    };
    const sleeps = () => {
      const asleep =
        !this.#busy && !this.#moves && performance.now() < this.#until;
      if (asleep) last = 0;
      return asleep;
    };

    let waiting = 0;
    let timer = 0;
    const tick = (now: number) => {
      waiting = 0;
      if (this.#busy || now - last > CALM) frame(now);
      if (sleeps())
        timer = window.setTimeout(
          this.#wake,
          this.#until - performance.now() + 1,
        );
      else this.#wake();
    };
    this.#wake = () => {
      clearTimeout(timer);
      if (!waiting && !signal.aborted) waiting = requestAnimationFrame(tick);
    };
    addEventListener(
      "pointermove",
      ({ clientX, clientY, timeStamp }) => {
        this.#pointer = { x: clientX, y: clientY, moved: timeStamp };
        this.#wake();
      },
      { signal, passive: true },
    );
    this.#listen(signal);
    this.#start();

    // While another tab is open, its icon is all there is to see. The page gets no frames then,
    // and its timers are slow, but a worker's are not.
    let worker: Worker | undefined;
    const stop = () => {
      worker?.terminate();
      worker = undefined;
    };
    const leave = () => {
      stop();
      last = 0;
      if (!document.hidden) return this.#wake();
      if (calm.matches) return;
      const end = after(AWAY);
      worker = new Worker(
        `data:text/javascript,setInterval(() => postMessage(0), ${TAB * 1000})`,
      );
      worker.onmessage = () => {
        if (!sleeps()) frame(performance.now());
        else if (performance.now() > end) stop();
      };
    };
    document.addEventListener("visibilitychange", leave, { signal });
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      stop();
    });
  }

  disconnectedCallback() {
    this.#stop?.abort();
  }

  /** A click is a trick. Moving or holding it picks it up, and letting go throws it. */
  #listen(signal: AbortSignal) {
    const button = this.#button;
    let press: { id: number; x: number; y: number } | undefined;
    let timer = 0;
    /** Whether this press picked it up, also when it broke free since. */
    let dragged = false;
    /** Where the pointer was lately. */
    let trail: { x: number; y: number; time: number }[] = [];

    /** Its middle goes to the pointer. */
    const hold = (clientX: number, clientY: number) => {
      const { left, up, unit } = this.#room();
      this.#held = {
        x: clientX / unit - left - 14,
        y: up + 14 - clientY / unit,
      };
    };
    const grab = () => {
      if (!press || dragged || calm.matches) return;
      dragged = true;
      hold(press.x, press.y);
      this.#start(this.#hang(), "happy");
    };
    const release = (time: number) => {
      clearTimeout(timer);
      press = undefined;
      if (!this.#held) return;
      this.#held = undefined;
      // As fast as the pointer was in its last moments.
      const recent = trail.filter((at) => time - at.time < 100);
      const [first, last] = [recent[0], recent.at(-1)];
      const seconds = first && last ? (last.time - first.time) / 1000 : 0;
      const speed = (way: "x" | "y") =>
        first && last && seconds
          ? clamp((last[way] - first[way]) / seconds, -THROW, THROW)
          : 0;
      this.#start(this.#letGo(speed("x"), speed("y")), "angry");
    };
    button.addEventListener(
      "pointerdown",
      ({ button: which, pointerId, clientX, clientY, timeStamp }) => {
        if (which) return;
        release(timeStamp);
        press = { id: pointerId, x: clientX, y: clientY };
        dragged = false;
        trail = [];
        button.setPointerCapture(pointerId);
        timer = window.setTimeout(grab, PRESS * 1000);
      },
      { signal },
    );
    addEventListener(
      "pointermove",
      ({ pointerId, buttons, clientX, clientY, timeStamp }) => {
        if (pointerId !== press?.id) return;
        // Let go where the browser did not tell, such as over a menu.
        if (!(buttons & 1)) return release(timeStamp);
        if (Math.hypot(clientX - press.x, clientY - press.y) > SLOP) grab();
        if (!this.#held) return;
        hold(clientX, clientY);
        trail = [...trail.slice(-9), { ...this.#held, time: timeStamp }];
      },
      { signal },
    );
    const ends = ({ pointerId, timeStamp }: PointerEvent) => {
      if (pointerId === press?.id) release(timeStamp);
    };
    addEventListener("pointerup", ends, { signal });
    addEventListener("pointercancel", ends, { signal });
    button.addEventListener("lostpointercapture", ends, { signal });
    addEventListener("blur", ({ timeStamp }) => release(timeStamp), { signal });
    button.addEventListener(
      "click",
      ({ detail }) => {
        // Letting go of it is a click too. One from the keyboard has no detail.
        if (!dragged || !detail) this.play(this.#another());
      },
      { signal },
    );
  }

  /** Drops what it was doing, for a move or to stand still. */
  #start(move?: Move, mood?: Mood) {
    const { beam, dust, space, ufo } = this.#parts;
    this.#burn(0, 0);
    ufo.setAttribute("visibility", "hidden");
    beam.setAttribute("opacity", "0");
    dust.setAttribute("opacity", "0");
    space.removeAttribute("clip-path");
    this.#next = undefined;
    this.#life = this.#live(move, mood);
    this.#life.next();
    this.#wake();
  }

  get #bored() {
    return performance.now() - this.#pointer.moved > BORED * 1000;
  }
  get #svg() {
    return this.querySelector("svg") as SVGElement;
  }
  get #button() {
    return this.querySelector("button") as HTMLButtonElement;
  }
  #box() {
    return this.#button.getBoundingClientRect();
  }

  /**
   * Not every browser plays an animated icon, so it is drawn there frame by frame. It feels and
   * turns as on the page, but never leaves its place, so the tab always has its icon.
   */
  #showInTab() {
    const icon = document.querySelector<HTMLLinkElement>(
      "link[rel=icon][type='image/svg+xml']",
    );
    if (!icon) return;
    // Smaller while it is turned, and still in the middle, so its corners stay in the picture.
    const turn = radians(this.#pose.turn);
    const scale = 1 / (Math.abs(Math.sin(turn)) + Math.abs(Math.cos(turn)));
    const spare = 14 * (1 - scale);
    this.#place(this.#copied, {
      ...this.#pose,
      x: spare * Math.sin(turn),
      lift: spare * Math.cos(turn),
      headX: 0,
      headLift: 0,
      boardLift: 0,
      scale,
    });
    // It has no page to take its colours from there.
    this.#copy.style.color = dark.matches ? "#fff" : "#171717";
    const source = new XMLSerializer().serializeToString(this.#copy);
    icon.href = `data:image/svg+xml,${encodeURIComponent(source)}`;
  }

  /** Each trick in turn, so another click shows another. */
  #another() {
    const tricks = Object.keys(this.#tricks) as Trick[];
    return tricks[this.#turn++ % tricks.length];
  }

  /** Puts the parts where they are in this pose, with the eyes as they are now. */
  #place({ body, head, board, eyes }: Parts, pose: typeof STANDING) {
    const { scale, squash, lean } = pose;
    const { x, y } = this.#head;
    const look = this.#look;
    // Turns and grows around the middle of the ground.
    body.setAttribute(
      "transform",
      `translate(${14 + pose.x} ${28 - pose.lift}) rotate(${pose.turn} 0 -14) scale(${scale * (1 + squash)} ${scale * (1 - squash)}) translate(-14 -28)`,
    );
    head.setAttribute(
      "transform",
      `translate(${lean * 0.2 + x * 0.7 + pose.headX} ${y * 0.5 - pose.headLift}) rotate(${lean + pose.headTurn + x * 2} 14 9.75)`,
    );
    board.setAttribute(
      "transform",
      `translate(0 ${-pose.boardLift}) rotate(${lean * 0.5 + pose.boardTurn} 14 24.5)`,
    );
    eyes.setAttribute(
      "d",
      path(this.#eyes, 9.2) + path(this.#eyes.slice(10), 18.8),
    );
    eyes.setAttribute("stroke-width", `${this.#eyes[20]}`);
    eyes.setAttribute(
      "transform",
      `translate(${look.x * 3.2} ${9.75 + look.y * 1.8}) scale(1 ${this.#open}) translate(0 -9.75)`,
    );
  }

  #draw(seconds: number) {
    const pose = this.#pose;
    const look = this.#look;
    const head = this.#head;
    const quick = share(seconds, 12);
    look.x += (pose.lookX - look.x) * quick;
    look.y += (pose.lookY - look.y) * quick;
    // The head is heavier than the eyes: it turns later, and only a little.
    const late = share(seconds, 4);
    head.x += (look.x - head.x) * late;
    head.y += (look.y - head.y) * late;

    const eyesTo = MOODS[pose.mood];
    const turned = share(seconds, 8);
    this.#eyes = this.#eyes.map((n, i) => n + (eyesTo[i] - n) * turned);
    const changes = this.#eyes.some((n, i) => Math.abs(eyesTo[i] - n) > 0.05);

    const blink = (performance.now() - this.#blink) / 1000 / BLINK;
    const blinks = blink >= 0 && blink < 1 && !calm.matches;
    if (blink >= 1) this.#blink = after(OPEN);
    this.#open = blinks ? 1 - 0.9 * arc(blink) : 1;
    this.#place(this.#parts, pose);

    const looks = Math.hypot(pose.lookX - head.x, pose.lookY - head.y) > 0.05;
    this.#moves = this.#busy || changes || blinks || looks;
    // The tab does not follow the pointer, which would redraw it all the time.
    this.#shows = this.#busy || changes || blinks || (looks && this.#bored);
  }

  #stay(pose: Partial<typeof STANDING> = {}) {
    this.#pose = { ...STANDING, ...pose };
  }

  *#live(move?: Move, feels?: Mood): Move {
    if (move) yield* this.#act(move, feels);
    for (;;) {
      yield* this.#stand();
      const [trick, mood] = this.#tricks[this.#next ?? this.#another()];
      this.#next = undefined;
      if (calm.matches) yield* this.#feel("happy");
      else yield* this.#act(trick(), mood);
    }
  }
  *#act(move: Move, mood: Mood = "own"): Move {
    this.#busy = true;
    yield* move;
    yield* this.#feel(mood);
    this.#busy = false;
  }

  /** Shows it with the head as well: it sways, shivers or shakes. */
  *#feel(mood: Mood): Move {
    yield* over(1.4, (p, time) => {
      const sway = {
        dizzy: 9 * Math.sin(time * 6),
        scared: 1.5 * Math.sin(time * 55),
        angry: 5 * Math.sin(time * 20) * Math.max(0, 1 - 2 * p),
      }[mood as string];
      this.#stay({ mood, headTurn: calm.matches ? 0 : (sway ?? 0) * (1 - p) });
    });
  }

  /** Watches the pointer, or looks around, until it is time for a trick. */
  *#stand(): Move {
    let mood: Mood = "own";
    let look = { x: 0, y: 0 };
    let change = after(random(2, 4));
    let glance = after(random(1, 2));
    const end = after(random(...REST));
    while (!this.#next && performance.now() < end) {
      yield;
      if (calm.matches) {
        this.#stay();
        this.#until = end;
        continue;
      }
      const now = performance.now();
      if (now > change) {
        mood = pick(IDLE);
        change = after(random(2, 4));
      }
      if (now > glance) {
        look = anywhere();
        glance = after(random(0.7, 3));
      }
      const { x, y } = this.#bored ? look : this.#toPointer();
      this.#stay({ mood, lookX: x, lookY: y });
      this.#until = Math.min(end, change, glance, this.#blink);
    }
  }

  #toPointer() {
    const { left, top, width, height } = this.#box();
    return {
      x: clamp((this.#pointer.x - left - width / 2) / FAR, -1, 1),
      y: clamp((this.#pointer.y - top - height / 2) / FAR, -1, 1),
    };
  }

  *#crouch(): Move {
    yield* over(0.16, (p) => this.#stay({ squash: 0.12 * arc(p) }));
  }

  /** How far it can go from its place to each edge of the window, in its own units. */
  #room() {
    const { left, right, top, bottom, height } = this.#box();
    const unit = height / 28;
    return {
      unit,
      left: left / unit,
      // Turned or flattened it is wider, and past these two edges the page would grow.
      right: (document.documentElement.clientWidth - right) / unit - 10,
      up: top / unit,
      down: Math.max(0, (innerHeight - bottom) / unit),
    };
  }

  /** Rides out of the window on the left, and comes back in from there. */
  *#slide(): Move {
    const left = this.#room().left + OUT;
    // Further takes longer, but not as much longer.
    const seconds = 0.35 + Math.sqrt(left) * 0.035;
    yield* over(0.25, (p) =>
      this.#stay({ x: 2 * ease(p), lean: 6 * p, mood: "ahead", lookX: -1 }),
    );
    yield* over(seconds, (p) =>
      this.#stay({
        x: 2 - (left + 2) * p * p,
        lean: 6 - 18 * Math.min(1, p * 4),
        mood: "ahead",
        lookX: -1,
      }),
    );
    yield* over(0.7);
    yield* over(seconds * 1.4, (p) =>
      this.#stay({
        x: -left * (1 - settle(p)),
        // Leans back to brake.
        lean: 12 * (1 - p) - 8 * Math.sin(p * p * Math.PI),
        mood: "ahead",
        lookX: 1 - p,
      }),
    );
  }

  /** The flame under the board, from out at 0 to full at 1. */
  #burn(time: number, power: number) {
    const { flame } = this.#parts;
    flame.setAttribute("visibility", power ? "visible" : "hidden");
    flame.setAttribute(
      "transform",
      `translate(0 26.5) scale(1 ${power * (0.85 + 0.15 * Math.sin(time * 50))})`,
    );
  }

  /** Burns until it is out of the window, and comes down on the flame. */
  *#rocket(): Move {
    // The flame leaves the window too.
    const up = this.#room().up + OUT + 20;
    const shake = (time: number) => 0.4 * Math.sin(time * 60);
    yield* over(0.6, (p, time) => {
      this.#burn(time, 0.6 * p);
      this.#stay({ x: shake(time) * p, squash: 0.08 * p, mood: "wide" });
    });
    yield* over(0.8, (p, time) => {
      this.#burn(time, 1);
      this.#stay({
        x: shake(time) * (1 - p),
        lift: up * p ** 3,
        mood: "excited",
        lookY: -1,
      });
    });
    yield* over(0.7);
    yield* over(1.3, (p, time) => {
      this.#burn(time, 1 - 0.6 * p);
      this.#stay({
        lift: up * (1 - settle(p)),
        lean: 5 * Math.sin(time * 5) * (1 - p),
        mood: "wide",
        lookY: 1,
      });
    });
    this.#burn(0, 0);
    yield* this.#crouch();
  }

  /** Loses its hold, and drops. */
  *#fall(): Move {
    // Looks down, and sees it coming.
    yield* over(0.7, (p, time) =>
      this.#stay({
        lean: 14 * Math.sin(time * 16) * p,
        mood: "scared",
        lookY: 1,
      }),
    );
    yield* this.#drop(0, 0, random(-120, 380));
  }

  /** Clings to its place until it is pulled off, then fights to get back, until it breaks free. */
  *#hang(): Move {
    const room = this.#room();
    /** Where the pointer has it, which is not where it is: it holds on, and tugs. */
    let { x, lift: y } = this.#pose;
    /** Caught in pieces, the head comes along. */
    let { headX, headLift } = this.#pose;
    let clings = Math.hypot(x, y) < 5;
    let loose = clings ? 0 : 1;
    let time = 0;
    let startled = 0.35;
    let speed = 0;
    let shaken = 0;
    /** Where it throws itself, how far it got, and how long until the next try. */
    let aim = { x: 0, y: 0 };
    const tug = { x: 0, y: 0 };
    let wait = 0.4;
    let tugs = false;
    let strength = 1;
    /** How long it was held away from its place, and how long it takes that. */
    let kept = 0;
    const patience = random(...PATIENCE);
    while (kept < patience) {
      const seconds = yield;
      if (!this.#held || !seconds) continue;
      time += seconds;
      if (!clings) kept += seconds;
      startled -= seconds;
      const close = share(seconds, 16);
      const before = speed;
      const right = (this.#held.x - x) * close;
      const up = (this.#held.y - y) * close;
      x += right;
      y += up;
      speed += (right / seconds - speed) * share(seconds, 10);
      const fast = clings ? 0 : Math.hypot(right, up) / seconds;
      const far = Math.hypot(x, y);
      if (clings && far > GRIP) {
        clings = false;
        startled = 0.35;
      }
      if (!clings) loose += (1 - loose) * share(seconds, 14);
      // Shaken from side to side, it gets dizzy.
      shaken = Math.max(0, shaken - seconds * 0.8);
      if (before * speed < 0 && fast > 250) shaken++;
      const dizzy = shaken > 2.5;

      // It throws itself towards its place, again and again, until it has to catch its breath.
      wait -= seconds;
      if (wait < 0) {
        tugs = !tugs && !clings && !dizzy;
        if (tugs) {
          const way = Math.atan2(-y, -x) + random(-0.6, 0.6);
          // Harder and harder.
          const reach = Math.min(
            random(28, 55) * (0.8 + (0.6 * kept) / patience),
            far * 0.7,
          );
          aim = { x: reach * Math.cos(way), y: reach * Math.sin(way) };
          wait = random(0.16, 0.3);
          strength -= 0.12;
        } else {
          aim = { x: 0, y: 0 };
          wait = strength > 0 ? random(0.08, 0.3) : 1.3;
        }
      }
      const tired = strength <= 0 && !tugs;
      if (tired && wait < 0.1) strength = 1;
      const jerk = share(seconds, tugs ? 22 : 12);
      tug.x += (aim.x - tug.x) * jerk;
      tug.y += (aim.y - tug.y) * jerk;

      let mood: Mood = tugs ? "excited" : "angry";
      if (dizzy) mood = "dizzy";
      else if (startled > 0) mood = "wide";
      else if (clings) mood = "excited";
      else if (fast > 500) mood = "scared";
      else if (tired) mood = "chill";
      headX *= 1 - close;
      headLift *= 1 - close;
      const gives = GIVE + (1 - GIVE) * loose;
      const lift = clamp(y * gives + tug.y, 5 - room.down, room.up);
      const strain = clings ? Math.min(1, far / GRIP) : tugs ? 1 : 0;
      const shiver = strain * Math.sin(time * 50);
      const home = clamp(-x / 60, -1, 1);
      this.#stay({
        x: clamp(x * gives + tug.x + shiver * 0.8, -room.left, room.right),
        lift,
        squash: -0.12 * strain,
        turn:
          clamp(speed * 0.04 * loose + tug.x * 0.7, -40, 40) +
          clamp(x * 0.25, -18, 18) * (1 - loose) +
          shiver * 3,
        headX,
        headLift,
        lean: home * 8 * loose,
        // The board stays on the ground for as long as it can.
        boardLift: -Math.max(0, lift) * (1 - loose),
        boardTurn: shiver * -8,
        mood,
        lookX: mood === "scared" ? clamp(speed / 500, -1, 1) : home,
        lookY: clamp(y / 60, -1, 1),
      });
    }
    this.#held = undefined;
    yield* this.#escape();
  }

  /** Slips out with a spin, and takes the rocket from there. */
  *#escape(): Move {
    const { x, lift, turn } = this.#pose;
    const room = this.#room();
    // Towards its place, and up.
    const toX = clamp(x * 0.75, -room.left, room.right);
    const toLift = clamp(lift * 0.75 + 20, 5 - room.down, room.up);
    const end = turn - 360 * (Math.sign(x) || 1);
    yield* over(0.45, (p) =>
      this.#stay({
        x: x + (toX - x) * settle(p),
        lift: lift + (toLift - lift) * settle(p),
        turn: turn + (Math.round(end / 360) * 360 - turn) * ease(p),
        mood: "wide",
      }),
    );
    yield* this.#flyHome(toX, toLift);
  }

  /** Springs back when it never got far. Otherwise it flies. */
  *#letGo(speedX: number, speedY: number): Move {
    const { x, lift, turn, boardLift } = this.#pose;
    if (Math.hypot(x, lift) > GRIP * GIVE + 4) {
      // Nothing falls quite straight.
      const aside = speedX + random(-90, 90);
      return yield* this.#drop(x, lift, aside, speedY, turn);
    }
    yield* over(0.5, (p) => {
      const left = (1 - p) ** 2 * Math.cos(p * 3 * Math.PI);
      this.#stay({
        x: x * left,
        lift: lift * left,
        turn: turn * left,
        boardLift: boardLift * left,
        mood: "angry",
      });
    });
  }

  /** Bounces off the edges of the window, smashes at the bottom, and takes the rocket home. */
  *#drop(x: number, lift: number, speedX: number, speedY = 0, turn = 0): Move {
    const room = this.#room();
    const floor = -room.down;
    /** Turns with the throw, just so much that it lands on its board. */
    const spin = () => {
      const seconds = airtime(speedY, Math.max(0, lift - floor));
      const most = seconds > 0.35 ? 360 : 0;
      const by = Math.abs(speedX) > 60 ? speedX * seconds : most;
      const end = 360 * Math.round((turn + clamp(by, -900, 900)) / 360);
      return seconds > 0 ? (end - turn) / seconds : 0;
    };
    let turns = spin();
    let squash = 0;
    while (lift > floor) {
      const seconds = yield;
      speedY -= GRAVITY * seconds;
      lift += speedY * seconds;
      x += speedX * seconds;
      turn += turns * seconds;
      squash *= Math.exp(-seconds * 12);
      if (x < -room.left || x > room.right) {
        x = clamp(x, -room.left, room.right);
        squash = -0.15;
        speedX *= -0.6;
        turns = spin();
      }
      if (lift > room.up && speedY > 0) {
        lift = room.up;
        squash = 0.2;
        speedY *= -0.4;
        turns = spin();
      }
      this.#stay({
        x,
        lift: Math.max(lift, floor),
        squash,
        turn,
        mood: "scared",
      });
    }
    yield* this.#smash(x, speedX, -speedY);
  }

  /** Lands, in one piece or in two, gets itself together, and takes the rocket home. */
  *#smash(x: number, speedX: number, speed: number): Move {
    const { dust } = this.#parts;
    const room = this.#room();
    const floor = -room.down;
    const breaks = speed > BREAK;
    const way = pick([-1, 1]);

    // No two landings are the same: how high each goes, how far, which way, and how it turns.
    const board = new Piece(
      x,
      0,
      speedX * 0.6 + (breaks ? random(-90, 90) : 0),
    );
    const head = breaks ? new Piece(x, SEAT, 0) : undefined;
    if (head) {
      const up = speed * random(0.28, 0.5);
      // Mostly near, where they can hit each other again.
      const far = way * random(0, 1) ** 2 * (60 + speed * 0.08);
      head.speedX = board.speedX + far / airtime(up, SEAT);
      head.launch(up, tumble(0, way * (speed > 1300 ? pick([1, 1, 2]) : 1)));
      board.launch(
        speed * random(0.15, 0.55),
        speed > 1100 ? pick([0, 180, -180, 360]) : 0,
        way * -9,
      );
    } else board.launch(speed * BOUNCE, 0, way * 9);

    /** A spring: it is pressed flat, and gets a little too tall before it is right again. */
    let squash = 0;
    let give = Math.min(speed, 2100) * 0.011;
    let time = 0;
    /** Whether the head came down on the board and stayed, and when they last hit each other. */
    let seated = false;
    let hit = -1;

    /** They hit each other from above, or push each other aside. */
    const collide = (head: Piece, seconds: number) => {
      const dx = head.x - board.x;
      if (Math.abs(dx) > 25) return;
      const out = Math.sign(dx) || way;
      const headOver = head.y + 8 > board.y + 3;
      const [over, under] = headOver ? [head, board] : [board, head];
      const gap = headOver
        ? head.y - board.y - SEAT
        : board.y + 1 - head.y - 17.5;
      if (gap > 0) return;
      if (gap < -7) {
        const push = out * (25 - Math.abs(dx)) * share(seconds, 25);
        head.x = clamp(head.x + push, -room.left, room.right);
        board.x = clamp(board.x - push, -room.left, room.right);
        return;
      }
      const fast = under.speedY - over.speedY;
      if (fast <= 0) return;
      if (headOver && fast < 170 && time > 0.2) {
        seated = true;
        head.turn = 90 * Math.round(head.turn / 90);
        return;
      }
      if (time > 0.05) hit = time;
      over.y -= gap;
      over.speedX += (headOver ? out : -out) * random(10, 110);
      const up = Math.max(under.speedY + fast * 0.35, headOver ? 0 : 150);
      const to =
        headOver && fast > 500
          ? tumble(over.turn, pick([-1, 0, 1]))
          : 90 * Math.round(over.turn / 90);
      over.launch(
        up,
        headOver ? to : 180 * Math.round(over.turn / 180),
        out * 8,
      );
      if (!under.lies) {
        const flat = headOver ? 180 : 90;
        under.launch(
          under.speedY - fast * 0.4,
          flat * Math.round(under.turn / flat),
        );
      }
    };
    const step = (seconds: number) => {
      time += seconds;
      board.move(seconds, -room.left, room.right);
      if (head && seated) {
        head.x += board.speedX * seconds;
        head.y = board.y + SEAT;
      } else if (head) {
        head.move(seconds, -room.left, room.right);
        collide(head, seconds);
      }
      give -= (squash * 900 + give * 20) * seconds;
      squash = clamp(squash + give * seconds, -0.2, 0.5);
    };
    const rests = (piece: Piece) => piece.lies && Math.abs(piece.speedX) < 4;
    /** The head beside the board or on it, `y` above the floor. */
    const headAt = (dx: number, y: number, turn = 0) => {
      const least = (seated ? SEAT : 0) + corner(turn, 26, 17.5);
      return {
        headX: dx / (1 + squash),
        headLift: (Math.max(y, least) - board.y - SEAT) / (1 - squash),
        headTurn: turn,
      };
    };

    while (!rests(board) || (head && !seated && !rests(head))) {
      const seconds = yield;
      // In small steps, so a slow frame does not change where it goes.
      const steps = Math.ceil(seconds * 240);
      for (let i = 0; i < steps; i++) step(seconds / steps);
      const p = Math.min(1, time * 2);
      // It spreads, but not out of the window.
      const wide = clamp(x, 45 - room.left, room.right - 45);
      dust.setAttribute(
        "transform",
        `translate(${14 + wide} ${28 - floor}) scale(${1 + 2.2 * settle(p)} ${1 + 1.4 * settle(p)})`,
      );
      dust.setAttribute("opacity", `${0.5 * (1 - p)}`);
      const pose = head
        ? {
            boardTurn: board.turn,
            boardLift: Math.max(0, corner(board.turn, 24, 5) - board.y),
            ...headAt(head.x - board.x, head.y, head.turn),
          }
        : { turn: board.turn, headLift: -6 * squash };
      this.#stay({
        x: board.x,
        lift: floor + board.y,
        squash,
        ...pose,
        // Hit again, it opens its eyes for a moment.
        mood: hit > 0 && time - hit < 0.35 ? "wide" : "dizzy",
      });
    }
    squash = 0;
    if (head) yield* this.#gather(board, head, floor, headAt, seated);
    else
      yield* over(1.1, (p, time) =>
        this.#stay({
          x: board.x,
          lift: floor,
          headTurn: 8 * Math.sin(time * 6) * (1 - p),
          mood: "dizzy",
        }),
      );
    yield* this.#flyHome(board.x, floor);
  }

  /** The head comes to itself, gets on its feet, and back on the board. */
  *#gather(
    board: Piece,
    head: Piece,
    floor: number,
    headAt: (dx: number, y: number, turn?: number) => Partial<typeof STANDING>,
    seated: boolean,
  ): Move {
    const show = (y: number, turn: number, pose: Partial<typeof STANDING>) =>
      this.#stay({
        x: board.x,
        lift: floor,
        ...headAt(head.x - board.x, y, turn),
        ...pose,
      });
    const ground = seated ? SEAT : 0;
    // The way it lies, as the shortest turn from its feet.
    const lay = head.turn - 360 * Math.round(head.turn / 360);
    yield* over(random(0.8, 1.4), (p, time) =>
      show(0, lay + 8 * Math.sin(time * 6) * (1 - p), { mood: "dizzy" }),
    );
    if (lay)
      yield* over(0.4, (p) =>
        show(ground + 12 * arc(p), lay * (1 - ease(p)), { mood: "wide" }),
      );
    if (!seated) {
      // Finds its board, which comes when it is far.
      const dx = head.x - board.x;
      const lookX = -Math.sign(dx);
      const from = board.x;
      const comes = Math.max(0, Math.abs(dx) - 45) * -lookX;
      yield* over(0.5 + Math.abs(comes) * 0.003, (p) => {
        board.x = from + comes * ease(p);
        show(0, 7 * lookX * arc(p), {
          boardTurn: Math.sign(comes) * 8 * arc(p),
          mood: "wide",
          lookX,
        });
      });
    }
    // Hops back on, or to the middle of it.
    const from = head.x;
    const high = seated ? 6 : 22;
    yield* over(seated ? 0.25 : 0.4, (p) => {
      head.x = from + (board.x - from) * p;
      show(ground + (SEAT - ground) * p + high * arc(p), 0, {
        mood: "excited",
      });
    });
    yield* over(0.22, (p) =>
      this.#stay({
        x: board.x,
        lift: floor,
        squash: 0.16 * arc(p),
        mood: "happy",
      }),
    );
  }

  /** Takes the rocket to its place, from anywhere. */
  *#flyHome(x: number, lift: number): Move {
    yield* over(0.5, (p, time) => {
      this.#burn(time, 0.6 * p);
      this.#stay({
        x: x + 0.4 * Math.sin(time * 60) * p,
        lift,
        squash: 0.1 * p,
        mood: "excited",
        lookY: -1,
      });
    });
    const way = Math.hypot(x, lift);
    yield* over(0.6 + Math.sqrt(way) * 0.03, (p, time) => {
      this.#burn(time, 1 - 0.6 * p ** 4);
      this.#stay({
        x: x * (1 - ease(p)),
        lift: lift * (1 - ease(p)),
        // Leans to where it flies.
        turn: clamp(-x * 0.06, -25, 25) * arc(p),
        mood: "excited",
        lookY: -1,
      });
    });
    this.#burn(0, 0);
    yield* this.#crouch();
  }

  *#hop(): Move {
    yield* this.#crouch();
    yield* over(0.55, (p) =>
      this.#stay({
        lift: 12 * arc(p),
        headLift: 3 * arc(p),
        boardTurn: -14 * Math.sin(p * Math.PI * 2),
        mood: "excited",
      }),
    );
    yield* this.#crouch();
  }

  /** The head goes one way round, and the board the other. */
  *#flip(): Move {
    yield* this.#crouch();
    yield* over(0.8, (p) =>
      this.#stay({
        headLift: 16 * arc(p),
        headTurn: 360 * ease(p),
        boardLift: 5 * arc(p),
        boardTurn: -360 * ease(p),
        mood: "wide",
      }),
    );
    yield* this.#crouch();
  }

  /** Sinks into the ground, and peeks out before it comes back up. */
  *#hide(): Move {
    const deep = -30;
    const peek = -13;
    const go = (from: number, to: number, seconds: number, mood: Mood) =>
      over(seconds, (p) =>
        this.#stay({ lift: from + (to - from) * ease(p), mood }),
      );
    const { space } = this.#parts;
    space.setAttribute("clip-path", "url(#yp-mascot-space)");
    yield* go(0, deep, 0.45, "own");
    yield* over(0.5);
    yield* go(deep, peek, 0.3, "ahead");
    for (const lookX of [-1, 1])
      yield* over(0.6, () => this.#stay({ lift: peek, mood: "ahead", lookX }));
    yield* go(peek, 0, 0.3, "scared");
    space.removeAttribute("clip-path");
  }

  /** Beamed up, flown away over the top of the window, and brought back. */
  *#ufo(): Move {
    const { beam, ufo } = this.#parts;
    const sky = this.#room().up + OUT;
    let up = sky;
    const fly = (time: number, light = 0) => {
      const y = 28 - up + Math.sin(time * 4) * 0.5;
      ufo.setAttribute(
        "transform",
        `translate(14 ${y}) rotate(${Math.sin(time * 3) * 3})`,
      );
      beam.setAttribute("transform", `translate(14 ${y}) scale(1 ${28 - y})`);
      beam.setAttribute("opacity", `${0.2 * light}`);
    };
    const comes = (then: () => void) =>
      over(0.9, (p, time) => {
        up = sky + (HOVER - sky) * settle(p);
        fly(time);
        then();
      });
    const goes = (then: () => void) =>
      over(0.6, (p, time) => {
        up = HOVER + (sky - HOVER) * p ** 3;
        fly(time);
        then();
      });
    /** From 0 on the ground to 1 in its seat. */
    const between = (p: number) => ({
      lift: (up + 5) * p,
      scale: 1 - (1 - SEATED) * p,
    });
    const beamed = (from: number, to: number, mood: Mood) =>
      over(1.1, (p, time) => {
        fly(time, Math.min(1, 5 * p, 5 * (1 - p)));
        this.#stay({
          ...between(from + (to - from) * ease(p)),
          lean: 8 * Math.sin(time * 6) * arc(p),
          mood,
        });
      });
    const watch = () => this.#stay({ mood: "wide", lookY: -1 });
    const ride = () => this.#stay({ ...between(1), mood: "wide" });

    ufo.setAttribute("visibility", "visible");
    yield* comes(watch);
    yield* beamed(0, 1, "wide");
    yield* goes(ride);
    yield* over(0.8);
    yield* comes(ride);
    yield* beamed(1, 0, "dizzy");
    yield* goes(watch);
    ufo.setAttribute("visibility", "hidden");
  }
}

if (!customElements.get("yp-mascot"))
  customElements.define("yp-mascot", Mascot);

declare global {
  interface HTMLElementTagNameMap {
    "yp-mascot": Mascot;
  }
}
