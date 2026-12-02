import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/* "From Childhood to Livelihood": the journey artwork. Every layer is a 1366 x 768 transparent image, so every layer fills the
   same frame. Back to front:

   FIXED (the same for every journey)       sky  >  clouds
   A JOURNEY (changes)                      land on the left  >  land on the right  >  figure on the left  >  figure on the right
   FIXED                                    road + milestone  >  moving road line  >  bus

   The hill (road + milestone) is in front of the scene and the bus is in front of the hill. The sky, clouds, hill, milestone, bus
   and the moving road line never change; only the journey (the land and the two figures) is swapped.

   How it plays (starts by itself when the scene is on screen, and then keeps going):
     1. only the hill and the milestone are there; the bus drives in from outside the left edge to the middle of the hill (3 seconds)
     2. as soon as the bus is in the middle, everything pops up at once: sky, clouds and the FIRST journey (both figures + their land)
     3. after a while the journey sinks back behind the hill and the NEXT journey pops up in its place. The bus, the milestone,
        the sky and the road line stay exactly as they are.
   4. after the last journey the first one comes round again, for as long as the page is open (no button, nothing to press).
   The moving road line and the drifting clouds are paused whenever the scene is off screen, so they cost nothing then.

   Visitors who prefer reduced motion see the finished scene straight away. */

const W = 1366;
const H = 768;

/* the road is a circle: centre (683, 1052.5) (measured on the artwork). The bus layer is drawn with the bus parked at the
   top of the hill (bottom centre at 683, 592), so riding on the circle of radius 460.5 puts the bus exactly there at the top
   and keeps it half under the white line all the way. */
const CX = 683.08;
const CY = 1052.5;
const BUS_ANCHOR = [683, 592]; // bottom centre of the parked bus
const R_BUS = CY - BUS_ANCHOR[1];
const BUS_FROM = -78; // degrees from the top of the hill: the bus starts out of sight, below the left edge

function busTransform(t) {
  const deg = BUS_FROM * (1 - t);
  const a = (deg * Math.PI) / 180;
  const x = CX + R_BUS * Math.sin(a);
  const y = CY - R_BUS * Math.cos(a);
  return `translate(${((x - BUS_ANCHOR[0]) / W) * 100}%, ${((y - BUS_ANCHOR[1]) / H) * 100}%) rotate(${deg}deg)`;
}

/* the land on the left can end in a straight vertical edge (it is meant to meet the land on the right). --fe is the soft-edge
   control: at 100% the land is exactly as designed. */
const LAND_EDGE = "linear-gradient(to right, #000 var(--fe), transparent calc(var(--fe) + 7%))";
const landMask = { WebkitMaskImage: LAND_EDGE, maskImage: LAND_EDGE };

/* the white brush-stroke line on the road. It is shown through a dash pattern that circles the centre of the hill
   (--a is the turn, in degrees), so the line looks like it is running under the bus. */
const DASH = "repeating-conic-gradient(from var(--a) at 50% 137.04%, #000 0deg 7deg, transparent 7deg 10deg)";
const stripeMask = { WebkitMaskImage: DASH, maskImage: DASH };

/* The journeys. Each one is four pictures (land left, land right, figure left, figure right) and an optional line of text that
   appears on the hill. To add a journey, add it here and put its key in the `journeys` list where the component is used. */
export const JOURNEYS = {
  adolescent: {
    left: "/journey/adolescent-village.webp", //  village with a hut, a haystack and a big tree
    right: "/journey/adolescent-school.webp", //  the school
    leftFigure: "/journey/adolescent-girl-grass.webp",
    rightFigure: "/journey/adolescent-girl-uniform.webp",
    caption: {
      title: "Childhood to Livelihood",
      text: "At Magic Bus we move children out of poverty by nurturing them on a journey from childhood to livelihood.",
    },
    label:
      "A journey from childhood to livelihood: a bus drives up a hill road to a milestone that reads Taking a million from childhood to livelihood; behind the hill, a girl carrying a bundle of dry grass on her head stands in front of her village, and beside her a girl in a school uniform stands in front of her high school.",
  },
  livelihood: {
    left: "/journey/livelihood-slum.webp", //       a crowded settlement
    right: "/journey/livelihood-airport.webp", //   an airport, with green hills in front
    leftFigure: "/journey/livelihood-girl-kurta.webp",
    rightFigure: "/journey/livelihood-girl-uniform.webp", // young woman in an airline uniform
    label:
      "A journey from childhood to livelihood: behind the hill road and its milestone, a smiling young woman in a blue kurta stands in front of a crowded settlement, and beside her a young woman in a red airline uniform stands in front of an airport.",
  },
  empowerment: {
    left: "/journey/06-field.webp", //          wheat field
    right: "/journey/08-shop.webp", //          the spice shop
    leftFigure: "/journey/05-woman-before.webp",
    rightFigure: "/journey/07-woman-after.webp",
    label:
      "A journey from labour to livelihood: behind the hill road and its milestone, a woman carrying a metal bowl on her head stands in a wheat field, and beside her a woman shows packets of spices in front of her own spice and general store.",
  },
};

const GROUP = ["field", "shop", "before", "after"];
const srcOf = (j, id) => ({ field: j.left, shop: j.right, before: j.leftFigure, after: j.rightFigure })[id];
const originOf = { before: "41% 90%", after: "58.6% 85%" };

/* Phones only: the picture is shown bigger and its outer edges are cut off (see the stage below), so the land on each side
   moves a little towards the middle to keep the village and the shop sign in view. */
const PHONE_NUDGE = { field: "max-sm:translate-x-[5%]", shop: "max-sm:-translate-x-[5%]" };

const EASE_IO = [0.65, 0, 0.35, 1];
const EASE_BUS = [0.45, 0, 0.55, 1];
const EASE_OUT = [0.16, 1, 0.3, 1];
const EASE_IN = [0.5, 0, 0.75, 0];

/* the timeline, in seconds */
const T = {
  go: 0.3, //        the bus sets off ...
  drive: 3, //       ... and takes 3 seconds to reach the middle of the hill
  visible: 4.8, //   how long a journey stays (from the moment it starts to pop up) before the next one replaces it
  leave: 0.8, //     how long it takes to sink back behind the hill
};
T.arrive = T.go + T.drive;

const DEFAULT_JOURNEYS = ["empowerment"];

export default function JourneyStory({ heading, journeys = DEFAULT_JOURNEYS, className = "" }) {
  const reduce = useReducedMotion();
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const close = useInView(wrapRef, { once: true, margin: "1600px" });
  /* the pictures (about 1 MB for the first journey) only start downloading once the page has finished loading and the browser is
     idle, so they never compete with the banner and the first things people see */
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const go = () => {
      const run = () => !cancelled && setIdle(true);
      if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 2500 });
      else setTimeout(run, 800);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", go);
    };
  }, []);
  const near = close && idle;
  const seen = useInView(wrapRef, { once: true, amount: 0.3 });
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0); // which journey is on stage
  const inView = useInView(wrapRef, { amount: 0 }); // is the scene on screen right now?
  const endless = useRef([]); // the animations that never end (road line, clouds): paused when the scene is off screen
  const journey = JOURNEYS[journeys[idx]] || JOURNEYS.empowerment;
  const n = journeys.length;

  /* wait until every layer of the first journey is downloaded and decoded, so nothing pops in half way */
  useEffect(() => {
    if (!near || ready) return;
    const imgs = [...(stageRef.current?.querySelectorAll("img") || [])];
    let alive = true;
    Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()))).then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, [near, ready]);

  /* get the next journey's pictures ready while this one is on stage */
  useEffect(() => {
    if (!started || n < 2) return;
    const next = JOURNEYS[journeys[(idx + 1) % n]];
    if (!next) return;
    [next.left, next.right, next.leftFigure, next.rightFigure].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [started, idx, n, journeys]);

  /* the fixed part: the road line keeps running, the bus drives in, the sky and clouds appear.  Plays once. */
  useEffect(() => {
    if (reduce || !ready || !seen) return;
    const root = stageRef.current;
    if (!root) return;
    const el = (id) => root.querySelector(`[data-layer="${id}"]`);
    const run = [];
    const go = (target, keyframes, options) => {
      const c = animate(target, keyframes, options);
      run.push(c);
      return c;
    };
    const bus = el("bus");
    const drive = (t) => (bus.style.transform = busTransform(t));
    setStarted(true);

    // (the road line keeps running round the hill, moving left against the bus, by itself: see .journey-road-line in index.css)
    endless.current = [];
    // the bus drives in from outside the left edge to the middle of the hill
    go(0, 1, { delay: T.go, duration: T.drive, ease: EASE_BUS, onUpdate: drive });
    // the bus is in the middle: the sky opens from the top of the hill and the clouds fade in
    go(el("sky"), { clipPath: ["circle(0% at 50% 64.5%)", "circle(95% at 50% 64.5%)"] }, { delay: T.arrive, duration: 1.2, ease: EASE_IO });
    go(el("clouds"), { opacity: [0, 1] }, { delay: T.arrive + 0.2, duration: 1.0, ease: "easeOut" });
    endless.current.push(go(el("clouds"), { x: ["1.5%", "-1.5%"] }, { delay: T.arrive + 0.2, duration: 30, ease: "linear" }));

    return () => {
      run.forEach((c) => c.stop());
      endless.current = [];
    };
  }, [ready, seen, reduce]);

  /* off screen: the road line and the clouds stand still (nothing is drawn, nothing is computed) */
  useEffect(() => {
    endless.current.forEach((c) => (inView ? c.play() : c.pause()));
  }, [inView, started]);

  /* the journey on stage: it pops up (the first one when the bus is in the middle), stays, then sinks and the next one takes over */
  useEffect(() => {
    if (!started || reduce) return;
    const root = stageRef.current;
    if (!root) return;
    const g = (id) => root.querySelector(`[data-g="${idx}"][data-layer="${id}"]`);
    const run = [];
    const timers = [];
    let alive = true;
    const go = (target, keyframes, options) => target && run.push(animate(target, keyframes, options));
    /* a figure pops up from behind the hill: it rises while fading in quickly (the delay has to be repeated for opacity) */
    const pop = (target, delay) => {
      go(target, { y: ["40%", "0%"] }, { delay, duration: 1.1, ease: EASE_OUT });
      go(target, { opacity: [0, 1] }, { delay, duration: 0.35, ease: "easeOut" });
    };

    const play = () => {
      if (!alive) return;
      const w = idx === 0 ? T.arrive : 0.05; // the first journey waits for the bus; the others follow straight away
      go(g("field"), { opacity: [0, 1], y: ["14%", "0%"] }, { delay: w + 0.1, duration: 1.0, ease: EASE_OUT });
      go(g("shop"), { opacity: [0, 1], y: ["14%", "0%"] }, { delay: w + 0.1, duration: 1.0, ease: EASE_OUT });
      pop(g("before"), w + 0.25);
      pop(g("after"), w + 0.25);
      go(g("caption"), { opacity: [0, 1] }, { delay: w + 1.4, duration: 0.8, ease: "easeOut" });

      if (n > 1) {
        // sink back behind the hill, then hand over to the next journey (after the last one, the first comes round again)
        timers.push(
          setTimeout(() => {
            ["before", "after"].forEach((id) => {
              go(g(id), { y: ["0%", "40%"] }, { duration: T.leave, ease: EASE_IN });
              go(g(id), { opacity: [1, 0] }, { duration: T.leave, ease: EASE_IN });
            });
            ["field", "shop"].forEach((id) => {
              go(g(id), { y: ["0%", "14%"] }, { duration: T.leave, ease: EASE_IN });
              go(g(id), { opacity: [1, 0] }, { duration: T.leave, ease: EASE_IN });
            });
            go(g("caption"), { opacity: [1, 0] }, { duration: T.leave * 0.6, ease: "easeIn" });
            timers.push(setTimeout(() => alive && setIdx((idx + 1) % n), T.leave * 1000 + 60));
          }, (w + T.visible) * 1000),
        );
      }
    };

    /* the next journey's pictures must be decoded before they pop up */
    const imgs = [...root.querySelectorAll(`[data-g="${idx}"]`)];
    Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()))).then(play);

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      run.forEach((c) => c.stop());
    };
  }, [started, idx, n, reduce]);

  /* where every layer starts (the finished scene is shown straight away for reduced motion) */
  const startStyle = (id) => {
    if (id === "stripe") return reduce ? { WebkitMaskImage: "none", maskImage: "none" } : { animationPlayState: inView ? "running" : "paused" };
    if (id === "bus") return reduce ? { opacity: 0 } : { transform: busTransform(0), transformOrigin: `${(BUS_ANCHOR[0] / W) * 100}% ${(BUS_ANCHOR[1] / H) * 100}%`, willChange: "transform" };
    if (id === "road") return reduce ? { opacity: 0 } : {};
    if (reduce) return id === "field" ? { "--fe": "100%" } : {};
    if (id === "sky") return { clipPath: "circle(0% at 50% 64.5%)" };
    if (id === "field") return { opacity: 0, "--fe": "100%" };
    return { opacity: 0 };
  };

  const img = (id, src, extra = {}) => (
    <img
      key={extra.key || id}
      data-layer={id}
      data-g={extra.g}
      src={near ? src : undefined}
      alt=""
      width={W}
      height={H}
      decoding="async"
      draggable={false}
      className={`pointer-events-none absolute inset-0 h-full w-full select-none ${id === "stripe" ? "journey-road-line" : ""} ${PHONE_NUDGE[id] || ""}`}
      style={{ ...extra.style, ...(originOf[id] ? { transformOrigin: originOf[id] } : null), ...startStyle(id) }}
    />
  );

  const caption = journey.caption;

  return (
    <section className={`overflow-hidden bg-[#FDFBF7] py-10 sm:py-16 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        {heading && <div className="mb-8 text-center md:mb-10">{heading}</div>}
        <div ref={wrapRef}>
          {/* phones: edge to edge and much taller. The artwork inside is wider than the screen, so the people look bigger
              and only the outer edges of the land are cut off. From tablet size up it is the whole picture, as before. */}
          <div
            ref={stageRef}
            role="img"
            aria-label={journey.label}
            className="relative aspect-[1366/768] w-full overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-black/5 max-sm:-mx-6 max-sm:aspect-[1000/768] max-sm:w-[calc(100%+3rem)] max-sm:rounded-none"
            style={{ containerType: "inline-size" }}
          >
           <div className="absolute inset-y-0 left-0 w-full max-sm:left-[-18.3%] max-sm:w-[136.6%]">
            {/* fixed: sky and clouds */}
            {img("sky", "/journey/03-sky.webp")}
            {img("clouds", "/journey/04-clouds.webp")}
            {/* the journey on stage */}
            {GROUP.map((id) => img(id, srcOf(journey, id), { g: idx, key: `${idx}-${id}`, style: id === "field" ? landMask : undefined }))}
            {caption && (
              <div
                key={`${idx}-caption`}
                data-g={idx}
                data-layer="caption"
                className="pointer-events-none absolute bottom-[3%] left-1/2 z-10 hidden w-[52%] -translate-x-1/2 text-center text-white sm:block"
                style={reduce ? undefined : { opacity: 0 }}
              >
                <p className="font-extrabold uppercase" style={{ fontSize: "2.1cqw", lineHeight: 1.3 }}>{caption.title}</p>
                <p style={{ fontSize: "1.7cqw", lineHeight: 1.45, marginTop: "0.5cqw" }}>{caption.text}</p>
              </div>
            )}
            {/* fixed: the hill with its milestone, the moving road line, the bus */}
            {img("road", "/journey/01-road.webp")}
            {img("stripe", "/journey/01b-road-stripe.webp", { style: stripeMask })}
            {img("bus", "/journey/02-bus.webp")}
           </div>
          </div>
          {caption && (
            <div className="mt-5 text-center sm:hidden">
              <p className="text-lg font-extrabold uppercase text-[#1A1A1A]">{caption.title}</p>
              <p className="mt-2 text-base text-[#1A1A1A]/80">{caption.text}</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
