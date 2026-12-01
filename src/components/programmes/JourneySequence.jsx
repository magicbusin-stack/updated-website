import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import JourneyStory from "./JourneyStory";

/* The two journeys one after the other, in the same frame: first the adolescent journey (the village girl and the school girl);
   when it has finished, the scene fades and the livelihood journey (the woman with the bowl and the woman with her own shop)
   starts by itself. The Replay button at the end starts the whole thing again from the adolescent journey. */

const HOLD_MS = 2400; // how long the finished adolescent scene stays on screen before it fades to the next journey
const FADE_MS = 550;

/* pictures of the second journey, downloaded in the background while the first one plays so the switch never shows a blank frame */
const NEXT_IMAGES = [
  "/journey/06-field.webp",
  "/journey/08-shop.webp",
  "/journey/05-woman-before.webp",
  "/journey/07-woman-after.webp",
];

const CAPTION = {
  title: "Childhood to Livelihood",
  text: "At Magic Bus we move children out of poverty by nurturing them on a journey from childhood to livelihood.",
};

export default function JourneySequence({ heading }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0); // 0 = adolescent journey, 1 = livelihood journey
  const [fading, setFading] = useState(false);
  const timers = useRef([]);
  const preloaded = useRef(false);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  /* fade out, switch to `to`, fade in */
  const goTo = useCallback((to, wait = 0) => {
    later(() => setFading(true), wait);
    later(() => {
      setStep(to);
      setFading(false);
    }, wait + FADE_MS);
  }, []);

  const preload = useCallback(() => {
    if (preloaded.current) return;
    preloaded.current = true;
    NEXT_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  /* visitors who prefer reduced motion: both finished scenes, one under the other, nothing moves */
  if (reduce) {
    return (
      <>
        {heading && <div className="bg-[#FDFBF7] px-6 pt-10 text-center sm:pt-16 lg:px-12">{heading}</div>}
        <JourneyStory scene="adolescent" {...CAPTION} className="pt-6 sm:pt-8" />
        <JourneyStory scene="livelihood" className="pt-2 sm:pt-4" />
      </>
    );
  }

  return (
    <>
      {heading && (
        <div className="bg-[#FDFBF7] px-6 pt-10 text-center sm:pt-16 lg:px-12">{heading}</div>
      )}
      <div style={{ opacity: fading ? 0 : 1, transition: `opacity ${FADE_MS}ms ease` }}>
        {step === 0 ? (
          <JourneyStory
            key="adolescent"
            scene="adolescent"
            {...CAPTION}
            hideReplay
            onSeen={preload}
            onDone={() => goTo(1, HOLD_MS)}
            className="pt-6 sm:pt-8"
          />
        ) : (
          <JourneyStory key="livelihood" scene="livelihood" onReplay={() => goTo(0)} className="pt-6 sm:pt-8" />
        )}
      </div>
    </>
  );
}
