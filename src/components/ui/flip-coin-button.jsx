import { useEffect, useRef, useState } from "react";
import "./flip-coin-button.css";

/* The site's Donate-style button.
   - The little Magic Bus on the left still bobs and spins its wheels on hover (unchanged).
   - The old coin-flip animation is gone. On click the Magic Bus now drives across the button, and then the page
     redirects (via onFlipComplete, the prop name is kept so every existing use keeps working).
   - size="lg" gives the bigger version used in the header.
   - size="cta" is for when Donate sits next to another call-to-action button: exactly 14rem x 3.5rem, the same size as
     those buttons (see HeroBanner), so the two always match. */

function cn(...inputs) {
  return inputs
    .flatMap((input) => {
      if (!input) return [];
      if (typeof input === "string") return [input];
      if (typeof input === "object") {
        return Object.entries(input)
          .filter(([, value]) => Boolean(value))
          .map(([key]) => key);
      }
      return [];
    })
    .join(" ");
}

function BusIcon({ className = "fcbBus" }) {
  return (
    <svg className={className} viewBox="0 0 42 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M4 11C4 7 7 4 11 4H27C30.5 4 33.5 6.5 35 10L37.5 15H4V11Z" fill="#FFCC04" />
      <path d="M29 6H33.8L35.8 11H29V6Z" fill="#38BDF8" />
      <rect x="22" y="6" width="5.5" height="5" rx="0.8" fill="#BAE6FD" />
      <rect x="15" y="6" width="5.5" height="5" rx="0.8" fill="#BAE6FD" />
      <rect x="8" y="6" width="5.5" height="5" rx="0.8" fill="#BAE6FD" />
      <path d="M3 14H38.5C39.3 14 40 14.7 39.8 15.5L38.8 19C38.4 20.2 37.3 21 36 21H5C3.9 21 3 20.1 3 19V14Z" fill="#E12228" />
      <path d="M4 13.5H38" stroke="#FFE169" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="38" cy="16.5" r="1.5" fill="#FFFBEB" />
      <g className="fcbWheel" style={{ transformOrigin: "11px 20.5px" }}>
        <circle cx="11" cy="20.5" r="4.2" fill="#1E293B" />
        <circle cx="11" cy="20.5" r="2.2" fill="#E2E8F0" />
        <circle cx="11" cy="20.5" r="0.8" fill="#475569" />
      </g>
      <g className="fcbWheel" style={{ transformOrigin: "31px 20.5px" }}>
        <circle cx="31" cy="20.5" r="4.2" fill="#1E293B" />
        <circle cx="31" cy="20.5" r="2.2" fill="#E2E8F0" />
        <circle cx="31" cy="20.5" r="0.8" fill="#475569" />
      </g>
    </svg>
  );
}

const DRIVE_MS = 1000; // (keep the same as the animation time in flip-coin-button.css) how long the bus takes to cross the button before the redirect

export default function FlipCoinButton({ children, onFlipComplete, size }) {
  const [clicked, setClicked] = useState(false);
  const timers = useRef([]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  const handleClick = () => {
    if (clicked) return;
    setClicked(true);
    timers.current.push(
      setTimeout(() => {
        if (onFlipComplete) onFlipComplete();
        timers.current.push(setTimeout(() => setClicked(false), 300));
      }, DRIVE_MS)
    );
  };

  return (
    <button type="button" className={cn("flipCoinButton", { clicked, fcbLarge: size === "lg" || size === "cta" || size === "hero", fcbCta: size === "cta", fcbHero: size === "hero" })} onClick={handleClick}>
      <span className="buttonText">
        <span className="fcbBadge">
          <span className="fcbBadgeInner">
            <BusIcon />
          </span>
        </span>
        <span className="fcbLabel">{children}</span>
      </span>
      <span className="fcbRoad" aria-hidden="true">
        <span className="fcbDriver">
          <BusIcon className="fcbDriverBus" />
        </span>
      </span>
    </button>
  );
}
