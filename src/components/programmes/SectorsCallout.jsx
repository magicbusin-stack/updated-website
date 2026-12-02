import React from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

/* The "placed in entry-level grey-collar roles across these sectors" statement, made to stand out.
   - a dark panel inside a red-to-yellow outline, with soft glows
   - the key phrase is yellow and a line draws itself under it once, when the panel scrolls into view
   - one chip per sector pops in, one after another; each chip lifts when you point at it (or tap it)
   - a light sweeps across the panel when you point at it
   Nothing blinks or loops. The sentence itself is passed in unchanged (highlight + rest). */

const EASE = [0.16, 1, 0.3, 1];

export default function SectorsCallout({ highlight, rest, sectors = [] }) {
    return (
        <div className="rounded-3xl bg-gradient-to-r from-brand-red via-brand-yellow to-brand-red p-[2px] shadow-xl">
            <div className="group relative overflow-hidden rounded-[22px] bg-[#1A1A1A] px-5 py-7 sm:px-8 md:px-10 md:py-9">
                {/* glows */}
                <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand-red/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-brand-yellow/20 blur-3xl" />
                {/* light sweep on hover */}
                <div className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-[1100ms] ease-out group-hover:translate-x-[420%]" />

                <div className="relative flex flex-col gap-5 md:flex-row md:items-start md:gap-7">
                    <motion.span
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-yellow text-[#1A1A1A] shadow-lg md:h-16 md:w-16"
                        initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 260, damping: 16 }}
                    >
                        <TrendingUp className="h-7 w-7 md:h-8 md:w-8" />
                    </motion.span>

                    <div className="min-w-0 flex-1">
                        <p className="text-xl font-semibold leading-snug text-white sm:text-2xl md:text-[1.7rem] md:leading-snug">
                            <span className="relative inline font-extrabold text-brand-yellow">
                                {highlight}
                                <motion.span
                                    aria-hidden="true"
                                    className="absolute -bottom-1 left-0 right-0 hidden h-[3px] origin-left rounded-full bg-brand-red md:block"
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
                                />
                            </span>{" "}
                            {rest}
                        </p>

                        {sectors.length > 0 && (
                            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Sectors">
                                {sectors.map((s, i) => (
                                    <motion.li
                                        key={s.sector}
                                        className="flex cursor-default items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-4 text-base font-bold text-white transition-colors duration-200 hover:border-brand-yellow/70 hover:bg-white/15 sm:text-lg"
                                        initial={{ opacity: 0, y: 18, scale: 0.85 }}
                                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.25 + 0.09 * i }}
                                        whileHover={{ y: -3 }}
                                        whileTap={{ scale: 0.96 }}
                                    >
                                        <span className={`flex h-8 w-8 items-center justify-center rounded-full ${s.color}`}>
                                            <s.icon className={`h-4 w-4 ${s.textColor || "text-white"}`} />
                                        </span>
                                        {s.sector}
                                    </motion.li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
