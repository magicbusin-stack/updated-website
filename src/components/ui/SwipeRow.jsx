import React, { Children, useCallback, useEffect, useRef, useState } from "react";

/* A row you swipe sideways on phones (so a long column of cards does not make the page endless).
   From the chosen breakpoint upwards it is NOT a slider at all: the children simply sit in the layout given in `wide`.

   Touch effect on phones: the card in the middle is full size and bright, the ones beside it are a little smaller and dimmer,
   a card shrinks slightly while it is pressed, and dots underneath show where you are (tap a dot to jump there).

   Props
   - wide:    the layout classes used from the breakpoint upwards, e.g. "md:grid md:grid-cols-3 md:gap-5"
   - bp:      "sm" | "md" | "lg"  (the screen size from which it stops being a slider; default "md")
   - itemClass: width of one card while it is a slider (default 82% of the screen so the next one peeks in)
   - dark:    dots for a dark background
   - shrink:  false = the cards beside the middle one are only dimmed, never made smaller (for boxes that must look the same size)
   - label:   accessible name of the slider                                                                          */

const BP = {
    sm: {
        row: "sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0 sm:snap-none",
        item: "sm:w-auto sm:shrink sm:scale-100 sm:opacity-100",
        dots: "sm:hidden",
    },
    md: {
        row: "md:mx-0 md:overflow-visible md:px-0 md:pb-0 md:snap-none",
        item: "md:w-auto md:shrink md:scale-100 md:opacity-100",
        dots: "md:hidden",
    },
    lg: {
        row: "lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0 lg:snap-none",
        item: "lg:w-auto lg:shrink lg:scale-100 lg:opacity-100",
        dots: "lg:hidden",
    },
};

export default function SwipeRow({ children, wide = "", bp = "md", itemClass = "w-[82%]", dark = false, shrink = true, label = "Swipe to see more", className = "" }) {
    const cls = BP[bp] || BP.md;
    const items = Children.toArray(children);
    const rowRef = useRef(null);
    const [active, setActive] = useState(0);
    const raf = useRef(0);

    /* which card is nearest the middle of the row */
    const measure = useCallback(() => {
        const row = rowRef.current;
        if (!row) return;
        const mid = row.scrollLeft + row.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        Array.from(row.children).forEach((el, i) => {
            const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
            if (d < bestDist) {
                bestDist = d;
                best = i;
            }
        });
        setActive(best);
    }, []);

    const onScroll = () => {
        cancelAnimationFrame(raf.current);
        raf.current = requestAnimationFrame(measure);
    };

    useEffect(() => {
        measure();
        return () => cancelAnimationFrame(raf.current);
    }, [measure]);

    const goTo = (i) => {
        const row = rowRef.current;
        const el = row && row.children[i];
        if (!el) return;
        row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
    };

    return (
        <div className={className}>
            <div
                ref={rowRef}
                onScroll={onScroll}
                role="group"
                aria-label={label}
                className={`-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${cls.row} ${wide}`}
            >
                {items.map((child, i) => (
                    <div
                        key={child.key ?? i}
                        className={`flex shrink-0 snap-center origin-center transition-[transform,opacity] duration-300 ease-out active:scale-[0.97] [&>*]:w-full ${itemClass} ${cls.item} ${
                            i === active ? "scale-100 opacity-100" : shrink ? "scale-[0.94] opacity-60" : "scale-100 opacity-60"
                        }`}
                    >
                        {child}
                    </div>
                ))}
            </div>

            {items.length > 1 && (
                <div className={`mt-1 flex justify-center gap-2 ${cls.dots}`}>
                    {items.map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => goTo(i)}
                            aria-label={`Show card ${i + 1} of ${items.length}`}
                            aria-current={i === active}
                            className="flex h-6 items-center px-0.5"
                        >
                            <span
                                className={`block h-2 rounded-full transition-all duration-300 ${
                                    i === active ? `w-6 ${dark ? "bg-brand-yellow" : "bg-brand-red"}` : `w-2 ${dark ? "bg-white/30" : "bg-[#1A1A1A]/20"}`
                                }`}
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
