import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    Accessibility, Apple, Backpack, BookCopy, BookOpen, Brain, Briefcase, CalendarHeart, ChevronLeft, ChevronRight, Cog,
    CookingPot, Flag, Flame, Flower2, Gift, GraduationCap, HandHeart, Headphones, Heart, HeartHandshake, Laptop,
    LayoutGrid, Leaf, Megaphone, Package, PaintRoller, PersonStanding, Presentation, Puzzle, Ribbon, Sandwich,
    School, Scissors, Shield, ShieldCheck, ShoppingBag, Smile, Sprout, Stethoscope, Target, TreePalm,
    TreeDeciduous, Trophy, University, Users, UsersRound, Venus,
} from "lucide-react";

/* a chess pawn, drawn in the same line style as the other icons */
function Pawn(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
            <circle cx="12" cy="6" r="3.5" />
            <path d="M9 10h6M10 10c0 3.5-1.2 5.5-3 7h10c-1.8-1.5-3-3.5-3-7" />
            <path d="M5 21v-1.5A2.5 2.5 0 0 1 7.5 17h9a2.5 2.5 0 0 1 2.5 2.5V21z" />
        </svg>
    );
}

/* the three ways to volunteer (one column each in the calendar) */
const TYPES = [
    { key: "outdoor", title: "Outdoor", where: "On-ground", about: "On-ground community engagement", Icon: Leaf, color: "#1E7A34", tint: "#EEF8F0" },
    { key: "indoor", title: "Indoor", where: "In-office / On-site", about: "Skill-based and creative volunteering", Icon: HandHeart, color: "#BF4F06", tint: "#FFF4EC" },
    { key: "virtual", title: "Virtual", where: "Online", about: "Knowledge-sharing and mentorship", Icon: Laptop, color: "#69309C", tint: "#F6F0FB" },
];

const MONTHS = [
    {
        short: "Jan", name: "January", color: "#1670AE", Icon: PersonStanding, theme: "Youth Day", focus: "Youth Engagement",
        outdoor: [Trophy, "Sports event and engagement activities for youth"],
        indoor: [ShoppingBag, "Tote bag printing for distribution to youth"],
        virtual: [Brain, "Session on how to handle exam stress"],
    },
    {
        short: "Feb", name: "February", color: "#C92F55", Icon: Heart, theme: "Month of Love", focus: "Inclusion & Care",
        outdoor: [School, "Visit to special schools and spend time with children"],
        indoor: [BookOpen, "Braille book making"],
        virtual: [Headphones, "Audio session with blind children to support their exam preparation"],
    },
    {
        short: "Mar", name: "March", color: "#8A2F9C", Icon: Venus, theme: "Women’s Day", focus: "Women Empowerment",
        outdoor: [University, "Visit to a women’s college and conduct a cyber safety session"],
        indoor: [Briefcase, "Invite girls to your office for a cyber safety session by employees and a career guidance session"],
        virtual: [Laptop, "Virtual session on cyber safety and career guidance for girls"],
    },
    {
        short: "Apr", name: "April", color: "#23793A", Icon: UsersRound, theme: "Panchayat Day & World Health Day", focus: "Local Governance & Health",
        outdoor: [Stethoscope, "Visit a village panchayat and organise a community health screening camp"],
        indoor: [Puzzle, "Create learning material for children with autism"],
        virtual: [Presentation, "Capacity-building session for a village panchayat or mandal panchayats"],
    },
    {
        short: "May", name: "May", color: "#996B00", Icon: School, theme: "School Transformation", focus: "Education & Learning",
        outdoor: [PaintRoller, "School transformation – painting classrooms and blackboards"],
        indoor: [LayoutGrid, "Create charts for school walls and flashcards for Anganwadis"],
        virtual: [GraduationCap, "Bridge session for college outgoing batches (career readiness)"],
    },
    {
        short: "Jun", name: "June", color: "#00757F", Icon: Backpack, theme: "Back to School", focus: "Education & Environment",
        outdoor: [Sprout, "School transformation activities and plantation drive"],
        indoor: [BookCopy, "School book covering and creating welcome charts for schools"],
        virtual: [Target, "Session for youth on “How to handle failure and plan further”"],
    },
    {
        short: "Jul", name: "July", color: "#155F9E", Icon: Pawn, theme: "Skilling & Education", focus: "World Skilling Day",
        outdoor: [TreeDeciduous, "Plantation drive and school transformation"],
        indoor: [Pawn, "Chess tournament with students at your campus"],
        virtual: [Cog, "World Skilling Day session – “Skills that help in life”"],
    },
    {
        short: "Aug", name: "August", color: "#3346A0", Icon: Flag, theme: "Independence Day, World Youth Day & Sports Day", focus: "Nation, Youth & Fitness",
        outdoor: [Flag, "Independence Day celebrations and sports events for students"],
        indoor: [Scissors, "Patriotic craft activities – flag making, badges and wall displays"],
        virtual: [Megaphone, "Session for youth on leadership, active citizenship and nation building"],
    },
    {
        short: "Sep", name: "September", color: "#6D48B5", Icon: Ribbon, theme: "World Suicide Prevention Day & Coconut Day", focus: "Well-being & Nutrition",
        outdoor: [TreePalm, "Coconut plantation drive (on World Coconut Day)"],
        indoor: [Apple, "Create nutritional charts for school dining rooms (National Nutrition Week)"],
        virtual: [HeartHandshake, "Awareness session on suicide prevention and mental well-being (World Suicide Prevention Day)"],
    },
    {
        short: "Oct", name: "October", color: "#BC4F05", Icon: Gift, theme: "Joy of Giving & Festive Season", focus: "Sharing & Community Support",
        outdoor: [Flame, "Celebrate Dussehra/Diwali at orphanages"],
        indoor: [Package, "Diya painting and preparation of donation drives (books, toys, blankets, mobile phones, clothes, etc.)"],
        virtual: [Flower2, "Session for girls on the International Girl Child Day (education, safety and opportunities)"],
    },
    {
        short: "Nov", name: "November", color: "#9C4418", Icon: Smile, theme: "Children’s Day", focus: "Children & Safety",
        outdoor: [CookingPot, "Visit schools and cook Thanksgiving meals for children"],
        indoor: [Sandwich, "Create flashcards for Anganwadi children and prepare Happy Meals (sandwiches)"],
        virtual: [Shield, "Session for girls on the Elimination of Violence Against Women (16 Days of Activism)"],
    },
    {
        short: "Dec", name: "December", color: "#7443A8", Icon: HandHeart, theme: "International Volunteer Day & Disability Inclusion", focus: "Volunteering & Inclusion",
        outdoor: [Users, "Visit orphanages and spend quality time with children"],
        indoor: [CalendarHeart, "“Volthon” – a full-day indoor volunteering event with multiple activities (chart making, braille, flashcards, etc.)"],
        virtual: [Accessibility, "Interactive session with disabled children on the International Day of Persons with Disabilities"],
    },
];

/* a springy "pop" for the icons when a month is opened */
const pop = (on, delay = 0) => ({
    initial: false,
    animate: on ? { scale: 1, rotate: 0 } : { scale: 0.4, rotate: -30 },
    transition: on ? { type: "spring", stiffness: 260, damping: 14, delay } : { duration: 0 },
});

export default function VolunteeringCalendar() {
    const [active, setActive] = useState(0);
    /* open on today's month (set after loading, so the pre-built page and the browser agree at first) */
    useEffect(() => setActive(new Date().getMonth()), []);
    const step = (d) => setActive((i) => (i + d + 12) % 12);

    return (
        <div>
            <div className="text-center">
                <h3 className="text-2xl font-extrabold leading-tight text-[#1A1A1A] md:text-4xl">Employee Volunteering Calendar</h3>
                <p className="mx-auto mt-3 max-w-3xl text-lg leading-relaxed text-[#1A1A1A]/80 md:text-xl">
                    A Year-Round Opportunity to Volunteer, Learn and Create Impact
                </p>
            </div>

            {/* the twelve months, each with the icon of its theme */}
            <div className="mt-7 grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-3 xl:grid-cols-12" role="group" aria-label="Choose a month">
                {MONTHS.map((m, i) => {
                    const on = i === active;
                    return (
                        <motion.button
                            key={m.short}
                            type="button"
                            onClick={() => setActive(i)}
                            aria-pressed={on}
                            aria-label={`${m.name}: ${m.theme}`}
                            whileTap={{ scale: 0.9 }}
                            whileHover={{ y: -4 }}
                            className="flex flex-col items-center gap-2 rounded-2xl border-2 px-1 py-3 transition-colors"
                            style={{ borderColor: on ? m.color : "#E5E7EB", background: on ? m.color : "#FFFFFF" }}
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: on ? "#FFFFFF" : `${m.color}1A`, color: m.color }}>
                                <m.Icon className="h-6 w-6" />
                            </span>
                            <span className="text-base font-extrabold" style={{ color: on ? "#FFFFFF" : "#1A1A1A" }}>{m.short}</span>
                        </motion.button>
                    );
                })}
            </div>

            {/* all twelve months are in the page (good for search engines); only the chosen one is shown */}
            {MONTHS.map((m, i) => {
                const on = i === active;
                return (
                    <div key={m.short} hidden={!on}>
                        <div className="mt-5 rounded-3xl p-5 text-white shadow-lg sm:p-7" style={{ background: m.color }}>
                            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                                <motion.span {...pop(on)} className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white sm:h-20 sm:w-20" style={{ color: m.color }}>
                                    <m.Icon className="h-8 w-8 sm:h-10 sm:w-10" />
                                </motion.span>
                                <div className="min-w-0">
                                    <p className="text-base font-extrabold uppercase tracking-[0.16em] text-white/85">{m.name}</p>
                                    <h4 className="mt-1 text-xl font-extrabold leading-snug text-white md:text-3xl">{m.theme}</h4>
                                    <p className="mt-1 text-lg leading-snug text-white/90">{m.focus}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 grid gap-4 lg:grid-cols-3">
                            {TYPES.map((t, n) => {
                                const [Icon, text] = m[t.key];
                                return (
                                    <motion.div
                                        key={t.key}
                                        initial={false}
                                        animate={on ? { y: 0 } : { y: 24 }}
                                        transition={{ duration: on ? 0.45 : 0, delay: on ? 0.07 * n : 0, ease: [0.16, 1, 0.3, 1] }}
                                        className="flex flex-col rounded-3xl border-t-8 p-4 shadow-sm min-[360px]:p-5 sm:p-6"
                                        style={{ borderColor: t.color, background: t.tint }}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white" style={{ background: t.color }}>
                                                <t.Icon className="h-6 w-6" />
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-xl font-extrabold leading-tight" style={{ color: t.color }}>{t.title} <span className="block text-base font-bold sm:inline">({t.where})</span></p>
                                                <p className="text-base leading-snug text-[#1A1A1A]/70">{t.about}</p>
                                            </div>
                                        </div>
                                        <div className="mt-4 flex flex-1 flex-col items-center justify-center gap-3 rounded-2xl bg-white p-4 text-center sm:flex-row sm:justify-start sm:gap-4 sm:text-left lg:flex-col lg:justify-center lg:text-center xl:flex-row xl:justify-start xl:text-left">
                                            <motion.span {...pop(on, 0.1 + 0.08 * n)} className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl" style={{ background: t.tint, color: t.color }}>
                                                <Icon className="h-9 w-9" />
                                            </motion.span>
                                            <p className="min-w-0 text-lg font-semibold leading-snug text-[#1A1A1A]">{text}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}

            <div className="mt-5 flex items-center justify-center gap-4">
                <button type="button" onClick={() => step(-1)} className="flex min-h-12 items-center gap-1 rounded-full border-2 border-gray-300 bg-white py-2 pl-3 pr-5 text-lg font-bold text-[#1A1A1A] transition active:scale-95 hover:border-brand-red">
                    <ChevronLeft className="h-5 w-5" />
                    {MONTHS[(active + 11) % 12].short}
                </button>
                <button type="button" onClick={() => step(1)} className="flex min-h-12 items-center gap-1 rounded-full border-2 border-gray-300 bg-white py-2 pl-5 pr-3 text-lg font-bold text-[#1A1A1A] transition active:scale-95 hover:border-brand-red">
                    {MONTHS[(active + 1) % 12].short}
                    <ChevronRight className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
}
