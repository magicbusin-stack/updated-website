import React from "react";
import { motion } from "framer-motion";

/* The five moving icons on the phone menu's section cards. Each one acts out its subject:
   about      the "i" badge flips round like a coin and its dot hops
   programmes a graduation cap is thrown up, flips and lands, tassel swinging
   partners   the clasped hands shake up and down
   resources  the pages of a book turn
   life       a person hops for joy and a star pops up beside them
   All five move at the same moment, rest, then move again together. The drawings are the same as the lucide icons used elsewhere.
   (Movement only: nothing blinks or fades.) */

const LAP = 4.4; //  seconds from one performance of an icon to its next
const ACT = 1.6; //  seconds one performance takes

function Svg({ children }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 overflow-visible" aria-hidden="true">
      {children}
    </svg>
  );
}

export default function MenuSectionIcon({ name, play = true }) {
  /* props for one moving part: `frames` are its keyframes, `times` says when (0 to 1) each is reached */
  const act = (frames, times) => {
    const rest = Object.fromEntries(Object.entries(frames).map(([k, v]) => [k, v[0]]));
    return {
      initial: rest,
      animate: play ? frames : rest,
      transition: play
        ? { duration: ACT, times, ease: "easeInOut", delay: 0.7, repeat: Infinity, repeatDelay: LAP - ACT }
        : { duration: 0.2 },
    };
  };

  if (name === "programmes") {
    const t = [0, 0.12, 0.38, 0.56, 0.78, 0.88, 1];
    return (
      <motion.span className="flex" {...act({ y: [0, 2, -7, -7, 0, 1, 0], rotate: [0, 0, 150, 260, 360, 360, 360], scaleY: [1, 0.75, 1.05, 1, 1, 0.8, 1] }, t)}>
        <Svg>
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
          <motion.path d="M22 10v6" style={{ originX: 0.5, originY: 0 }} {...act({ rotate: [0, 0, 55, 40, -35, 22, 0] }, t)} />
        </Svg>
      </motion.span>
    );
  }

  if (name === "partners") {
    /* the clasped hands stay as one drawing and just shake up and down */
    return (
      <motion.span className="flex" {...act({ y: [0, -3, 2.5, -3, 2.5, -1.5, 0], rotate: [0, -10, 8, -10, 8, -4, 0] }, [0, 0.15, 0.32, 0.49, 0.66, 0.83, 1])}>
        <Svg>
          <path d="m11 17 2 2a1 1 0 1 0 3-3" />
          <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
          <path d="m21 3 1 11h-2" />
          <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
          <path d="M3 4h8" />
        </Svg>
      </motion.span>
    );
  }

  if (name === "resources") {
    /* a page = the right half of the book; it swings round the spine and lands on the left half */
    const page = (from, to) => (
      <motion.g style={{ originX: 0, originY: 0.5 }} {...act({ scaleX: [1, 1, 0.1, -1, -1], skewY: [0, 0, -22, 0, 0] }, [0, from, (from + to) / 2, to, 1])}>
        <path d="M12 7a4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3z" fill="#FFF1BF" />
        <path d="M15.5 8h3M15.5 12h3" strokeWidth="1.5" />
      </motion.g>
    );
    return (
      <span className="flex">
        <Svg>
          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
          <path d="M5.5 8h3M5.5 12h3M15.5 8h3M15.5 12h3" strokeWidth="1.5" />
          {page(0.5, 0.82)}
          {page(0.26, 0.58)}
          {page(0.02, 0.34)}
          <path d="M12 7v14" />
        </Svg>
      </span>
    );
  }

  if (name === "life") {
    return (
      <span className="flex">
        <Svg>
          <motion.g {...act({ y: [0, -4, 0, -2.5, 0, 0] }, [0, 0.16, 0.32, 0.46, 0.6, 1])}>
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </motion.g>
          <motion.path
            d="M20 1l1.06 2.54 2.74.22-2.09 1.8.64 2.68L20 6.800l-2.35 1.44.64-2.68-2.09-1.8 2.74-.22z"
            fill="currentColor"
            stroke="none"
            {...act({ scale: [0, 0, 1.15, 1, 0, 0], y: [1, 1, -2, -3, -4, -4], rotate: [0, 0, 144, 216, 288, 288] }, [0, 0.2, 0.46, 0.76, 0.92, 1])}
          />
        </Svg>
      </span>
    );
  }

  /* about */
  return (
    <motion.span className="flex" {...act({ rotateY: [0, 360, 360] }, [0, 0.5, 1])}>
      <Svg>
        <circle cx="12" cy="12" r="10" />
        <motion.path d="M12 16v-4" style={{ originX: 0.5, originY: 1 }} {...act({ scaleY: [1, 1, 0.5, 1.15, 1, 1] }, [0, 0.46, 0.56, 0.68, 0.8, 1])} />
        <motion.path d="M12 8h.01" strokeWidth="3" {...act({ y: [0, 0, 1.500, -4.500, 0, 0] }, [0, 0.46, 0.56, 0.7, 0.84, 1])} />
      </Svg>
    </motion.span>
  );
}
