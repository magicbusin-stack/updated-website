import React from "react";
import { useReducedMotion } from "framer-motion";
import JourneyStory from "./JourneyStory";

/* The journeys, one after the other, on one fixed stage: the sky, the hill with its milestone, the bus and the moving road line
   stay exactly as they are; only the journey changes.
   Order: adolescent, then livelihood, then women empowerment.
   To add another journey, define it in JOURNEYS (JourneyStory.jsx) and put its key in the list below, in the order it should play. */
const JOURNEY_ORDER = ["adolescent", "livelihood", "empowerment"];

export default function JourneySequence({ heading }) {
  const reduce = useReducedMotion();

  /* visitors who prefer reduced motion: every finished scene, one under the other, nothing moves */
  if (reduce) {
    return (
      <>
        {heading && <div className="bg-[#FDFBF7] px-6 pt-10 text-center sm:pt-16 lg:px-12">{heading}</div>}
        {JOURNEY_ORDER.map((j) => (
          <JourneyStory key={j} journeys={[j]} className="pt-6 sm:pt-8" />
        ))}
      </>
    );
  }

  return <JourneyStory journeys={JOURNEY_ORDER} heading={heading} />;
}
