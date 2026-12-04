import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
    ArrowRight,
    Building2,
    BriefcaseBusiness,
    CalendarDays,
    Download,
    Equal,
    Gift,
    GraduationCap,
    HandHeart,
    HeartHandshake,
    HeartPulse,
    Leaf,
    Mail,
    Network,
    Phone,
    Rocket,
    Scale,
    School,
    ShieldCheck,
    Smile,
    Target,
    TreePine,
    TrendingUp,
    Trophy,
    Users2,
} from "lucide-react";
import Layout from "../components/Layout";
import HeroBanner from "../components/HeroBanner";
import FAQSection from "../components/Home/FAQSectiom";
import SwipeRow from "../components/ui/SwipeRow";
import LogoMarquee from "../components/Corporate/LogoMarquee";
import VolunteeringCalendar from "../components/evp/VolunteeringCalendar";

const EASE = [0.16, 1, 0.3, 1];

function FadeUp({ children, delay = 0, className = "" }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-70px" });
    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: EASE, delay }}
        >
            {children}
        </motion.div>
    );
}

/* the headline used on most pages: key words in red, a short yellow bar under it */
function Heading({ lead, accent, tail = "", center = true, long = false }) {
    return (
        <FadeUp className={center ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
            <h2 className={`font-extrabold leading-tight text-[#1A1A1A] md:text-5xl ${long ? "text-3xl" : "text-4xl"}`}>
                {lead} <span className={`text-brand-red ${accent.length <= 16 ? "min-[360px]:whitespace-nowrap" : ""}`}>{accent}</span>
                {tail}
            </h2>
            <div className={`mt-4 h-1.5 w-24 rounded-full bg-brand-yellow ${center ? "mx-auto" : ""}`} />
        </FadeUp>
    );
}

const BODY = "text-lg leading-relaxed text-[#1A1A1A]/85 md:text-xl md:leading-relaxed";

/* ═══════════════════════ CONTENT ═══════════════════════ */

const evpFaq = [
    {
        question: "Does Magic Bus offer virtual or hybrid options for volunteering?",
        category: "Format",
        answer:
            "Employee volunteering programmes with Magic Bus are of three types: indoor, outdoor, and virtual. Corporates can opt for the option best suited to their team capacity.",
    },
    {
        question: "Does Magic Bus provide certificates or recognition for employee volunteers?",
        category: "Recognition",
        answer:
            "Based on the requirement, the NGO provides a certificate of participation to each employee volunteering for community service programmes, recognising their commitment to serving society at large.",
    },
    {
        question: "Are Magic Bus volunteering sessions suitable for leadership teams or senior executives?",
        category: "Participation",
        answer:
            "Yes. Volunteering programmes of Magic Bus are suitable for employees across the company hierarchy, ranging from senior leadership to junior and mid-level teams. Employees are encouraged to participate in large numbers for empowering underserved communities.",
    },
    {
        question: "Can Magic Bus customise volunteering activities based on our company’s CSR or ESG priorities?",
        category: "Customisation",
        answer:
            "Yes. Magic Bus facilitates corporate volunteering programmes in India based on a company’s CSR focus, ESG goals, employee skill sets, location, and time availability. Activities can be customised across themes such as education, gender, and youth development.",
    },
    {
        question: "How does Magic Bus ensure the safety and effectiveness of employee volunteering activities?",
        category: "Safety",
        answer:
            "All volunteering activities follow safety protocols. Structured formats and on-ground coordination ensure that employee volunteers have a safe and well-managed experience while delivering positive outcomes for communities.",
    },
];

const NEEDS = [
    { text: "Greater employee morale and alignment with purpose", Icon: Smile, color: "#E12228", ink: "#FFFFFF" },
    { text: "Better collaboration across functions", Icon: Network, color: "#21BDEA", ink: "#1A1A1A" },
    { text: "Improved employee retention and leadership traits", Icon: TrendingUp, color: "#A6CE39", ink: "#1A1A1A" },
    { text: "Elevated brand trust with various stakeholders", Icon: ShieldCheck, color: "#FFCC04", ink: "#1A1A1A" },
];

const ALIGNED = [
    { text: "Your CSR objectives", Icon: Target, color: "#E12228", ink: "#FFFFFF" },
    { text: "ESG priorities", Icon: Leaf, color: "#A6CE39", ink: "#1A1A1A" },
    { text: "Employee skills, interests, and availability", Icon: Users2, color: "#21BDEA", ink: "#1A1A1A" },
];

const WHY_CHOOSE = [
    { title: "Need-driven", desc: "Designed around community priorities, not optics", Icon: HeartHandshake },
    { title: "Structured", desc: "Clear objectives, roles, and outcomes", Icon: BriefcaseBusiness },
    { title: "Safe & inclusive", desc: "Delivered by trained on-ground teams", Icon: ShieldCheck },
    { title: "Impact-focused", desc: "Aligned with CSR and ESG goals", Icon: Users2 },
];

/* the colours are the ones the United Nations uses for each goal */
const SDGS = [
    { n: 4, title: "Quality Education", Icon: GraduationCap, color: "#C5192D" },
    { n: 5, title: "Gender Equality", Icon: Equal, color: "#E5361C" },
    { n: 8, title: "Decent Work & Economic Growth", Icon: TrendingUp, color: "#A21942" },
    { n: 10, title: "Reduced Inequalities", Icon: Scale, color: "#DD1367" },
];

const OPPORTUNITIES = [
    {
        title: "Youth Development",
        text: "Empower young people with opportunities that build confidence, skills, and employability.",
        Icon: Rocket, color: "#E12228", ink: "#FFFFFF",
    },
    {
        title: "Education & School Transformation",
        text: "Support children and schools by creating engaging, inclusive, and improved learning environments.",
        Icon: School, color: "#21BDEA", ink: "#1A1A1A",
    },
    {
        title: "Inclusion, Diversity, Equity & Belonging (DEI)",
        text: "Promote inclusive communities by creating opportunities that encourage empathy, accessibility, diversity, and equal participation.",
        Icon: HeartHandshake, color: "#B0238C", ink: "#FFFFFF",
    },
    {
        title: "Elderly Care & Well-being",
        text: "Create meaningful connections with senior citizens through companionship, engagement, and activities that support their emotional and social well-being.",
        Icon: HandHeart, color: "#F58220", ink: "#1A1A1A",
    },
    {
        title: "Sports-Based Activities",
        text: "Use the power of sports to promote teamwork, confidence, physical well-being, and positive development among children and youth.",
        Icon: Trophy, color: "#FFCC04", ink: "#1A1A1A",
    },
    {
        title: "Sustainability Initiatives",
        text: "Engage employees in creating cleaner, greener, and more sustainable communities.",
        Icon: TreePine, color: "#A6CE39", ink: "#1A1A1A",
    },
    {
        title: "Health & Well-being",
        text: "Promote awareness, dignity, and healthy practices through hands-on employee volunteering.",
        Icon: HeartPulse, color: "#E12228", ink: "#FFFFFF",
    },
    {
        title: "Community & Seasonal",
        text: "Mark meaningful occasions by giving back—from school kits and winter relief to festive celebrations with communities.",
        Icon: Gift, color: "#21BDEA", ink: "#1A1A1A",
    },
    {
        title: "Urban Community Visits",
        text: "Engage employees through visits to urban communities, where they can interact with children, youth, women, and families and participate in meaningful activities that support learning, well-being, and community development.",
        Icon: Building2, color: "#B0238C", ink: "#FFFFFF",
    },
];

const DAYS = ["Literacy Day", "World Environment Day", "International Women\u2019s Day"];

const PARTNER_LOGOS = [
    { name: "The Hans Foundation", logo: "/partners/1 (1).jpg" },
    { name: "Think Beyond - The Extra Mile", logo: "/partners/1 (2).jpg" },
    { name: "Government of Madhya Pradesh", logo: "/partners/1 (3).jpg" },
    { name: "J.P. Morgan", logo: "/partners/1 (4).jpg" },
    { name: "WPP India CSR Foundation", logo: "/partners/1 (5).jpg" },
    { name: "Qualcomm", logo: "/partners/1 (6).jpg" },
];

/* ═══════════════════════ SECTIONS ═══════════════════════ */

function NeedSection() {
    return (
        <section className="overflow-hidden bg-white py-12 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <Heading lead="Corporate Volunteering:" accent="Need for Today" />
                <FadeUp className="mx-auto mt-6 max-w-4xl text-center">
                    <p className={BODY}>
                        Employee volunteering might make employees feel good personally. However, when it comes to organisations,
                        <span className="font-semibold"> corporate volunteering programmes in india </span>
                        can help organisations strengthen leadership traits, culture, and employer brand, while building measurable social value in reality.
                    </p>
                </FadeUp>

                <SwipeRow bp="sm" label="Why corporate volunteering matters" className="mt-10" wide="sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                    {NEEDS.map((n) => (
                        <div key={n.text} className="group relative h-full overflow-hidden rounded-3xl border border-gray-200 bg-[#F7F7F5] p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl">
                            <span className="absolute inset-x-0 top-0 h-2" style={{ background: n.color }} />
                            <span className="mt-2 flex h-16 w-16 items-center justify-center rounded-2xl shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" style={{ background: n.color, color: n.ink }}>
                                <n.Icon className="h-8 w-8" />
                            </span>
                            <p className="mt-5 text-xl font-bold leading-snug text-[#1A1A1A]">{n.text}</p>
                        </div>
                    ))}
                </SwipeRow>

                <FadeUp className="mt-10">
                    <div className="rounded-3xl bg-gradient-to-r from-brand-red to-[#c9212b] p-6 text-center shadow-xl sm:p-8">
                        <p className="mx-auto max-w-4xl text-xl font-bold leading-relaxed text-white sm:text-2xl sm:leading-relaxed">
                            The main differentiator is seen in how these volunteering programmes are thoughtfully designed and ultimately delivered.
                        </p>
                    </div>
                </FadeUp>
            </div>
        </section>
    );
}

function WithMagicBusSection() {
    return (
        <section className="overflow-hidden bg-[#F7F7F5] py-12 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <Heading lead="Employee Volunteering with" accent="Magic Bus" />
                <FadeUp className="mx-auto mt-6 max-w-4xl text-center">
                    <p className={BODY}>
                        At Magic Bus, <span className="font-semibold">corporate volunteering programmes in india</span> move beyond one-off activities.
                        Our Employee Volunteering Programme (EVP) enables companies to convert intent into action through structured, outcome-driven experiences.
                    </p>
                </FadeUp>

                <FadeUp className="mt-10 text-center">
                    <p className="text-xl font-extrabold text-[#1A1A1A] md:text-2xl">We co-create volunteering engagements aligned with:</p>
                </FadeUp>
                <div className="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
                    {ALIGNED.map((a, i) => (
                        <FadeUp key={a.text} delay={0.08 * i} className="h-full">
                            <div className="flex h-full items-center gap-4 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg md:flex-col md:p-7 md:text-center">
                                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full shadow-md md:h-16 md:w-16" style={{ background: a.color, color: a.ink }}>
                                    <a.Icon className="h-7 w-7 md:h-8 md:w-8" />
                                </span>
                                <p className="text-lg font-bold leading-snug text-[#1A1A1A] md:text-xl">{a.text}</p>
                            </div>
                        </FadeUp>
                    ))}
                </div>
                <FadeUp className="mx-auto mt-6 max-w-4xl text-center">
                    <p className={BODY}>Every activity responds to real, on-ground needs of adolescents and youth ensuring impact is meaningful, ethical, and sustainable.</p>
                </FadeUp>

                {/* why companies choose us */}
                <FadeUp className="mt-12">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#103f7b] to-[#1a5ca6] p-6 text-white shadow-xl sm:p-10">
                        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-yellow/25 blur-3xl" />
                        <div className="relative">
                            <h3 className="text-3xl font-extrabold leading-tight text-white md:text-4xl">
                                Why Companies Choose <span className="text-brand-yellow">Magic Bus</span>
                            </h3>
                            <p className="mt-4 max-w-4xl text-lg leading-relaxed text-white/90 md:text-xl md:leading-relaxed">
                                With over 27 years of experience working with young people at scale, Magic Bus brings credibility, safety, and structure to
                                <span className="font-semibold"> corporate volunteering programmes in india</span>.
                            </p>

                            <SwipeRow bp="sm" dark label="Why companies choose Magic Bus" className="mt-8" wide="sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
                                {WHY_CHOOSE.map((w) => (
                                    <div key={w.title} className="group h-full rounded-2xl border border-white/20 bg-white/10 p-5 transition duration-300 hover:-translate-y-1 hover:bg-white/20">
                                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-yellow text-[#1A1A1A] transition-transform duration-300 group-hover:scale-110">
                                            <w.Icon className="h-7 w-7" />
                                        </span>
                                        <p className="mt-4 text-xl font-extrabold leading-snug">{w.title}</p>
                                        <p className="mt-2 text-lg leading-snug text-white/85">{w.desc}</p>
                                    </div>
                                ))}
                            </SwipeRow>

                            <p className="mt-6 text-lg leading-relaxed text-white/90">
                                As one of the well-known <span className="font-semibold">corporate volunteering ngos in india</span>, Magic Bus ensures volunteering creates value for both employees and communities.
                            </p>
                        </div>
                    </div>
                </FadeUp>
            </div>
        </section>
    );
}

function SdgSection() {
    return (
        <section className="overflow-hidden bg-white py-12 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <Heading lead="Magic Bus Alignment with the" accent="Sustainable Development Goals" tail=" (SDGs)" long />
                <FadeUp className="mx-auto mt-6 max-w-4xl text-center">
                    <p className={BODY}>
                        Magic Bus volunteering programmes contribute directly to SDG 4 (Quality Education), SDG 5 (Gender Equality),
                        SDG 8 (Decent Work &amp; Economic Growth), and SDG 10 (Reduced Inequalities).
                    </p>
                </FadeUp>

                <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                    {SDGS.map((g, i) => (
                        <FadeUp key={g.n} delay={0.08 * i} className="h-full">
                            <motion.div
                                whileHover={{ y: -8, rotate: i % 2 ? 1.2 : -1.2 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative flex h-full min-h-48 flex-col overflow-hidden rounded-3xl p-4 text-white shadow-lg sm:min-h-64 sm:p-6"
                                style={{ background: g.color }}
                            >
                                <span aria-hidden="true" className="pointer-events-none absolute -bottom-8 -right-6 opacity-20 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-125">
                                    <g.Icon className="h-32 w-32 sm:h-40 sm:w-40" />
                                </span>
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white sm:h-14 sm:w-14" style={{ color: g.color }}>
                                    <g.Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                                </span>
                                <p className="relative mt-4 text-sm font-extrabold uppercase tracking-[0.18em]">SDG</p>
                                <p className="relative text-6xl font-black leading-none sm:text-7xl">{g.n}</p>
                                <p className="relative mt-3 text-base font-bold leading-snug min-[360px]:text-lg sm:text-xl">{g.title}</p>
                            </motion.div>
                        </FadeUp>
                    ))}
                </div>

                <FadeUp className="mx-auto mt-8 max-w-4xl text-center">
                    <p className={BODY}>
                        These alignments help organisations strengthen ESG reporting and stakeholder communication through
                        <span className="font-semibold"> corporate volunteering programmes in india</span>.
                    </p>
                </FadeUp>
            </div>
        </section>
    );
}

function OpportunitiesSection() {
    return (
        <section id="volunteering-opportunities" className="scroll-mt-24 overflow-hidden bg-[#F7F7F5] py-12 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
                <Heading lead="Volunteering Opportunities with" accent="Magic Bus" />
                <FadeUp className="mx-auto mt-6 max-w-4xl text-center">
                    <p className={BODY}>
                        We organise structured <span className="font-semibold">employee volunteering programme</span> journeys as single-day engagements,
                        recurring programmes, and yearly corporate volunteering calendars.
                    </p>
                </FadeUp>

                {/* phones: swipe through the nine; tablet and desktop: a grid */}
                <SwipeRow
                    bp="sm"
                    label="Volunteering opportunities"
                    itemClass="w-[88%]"
                    className="mt-10"
                    wide="sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 sm:[&>*:last-child]:col-span-2 lg:[&>*:last-child]:col-span-1"
                >
                    {OPPORTUNITIES.map((o, i) => (
                        <article key={o.title} className="group relative h-full overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl max-sm:p-5 sm:p-7">
                            <span className="absolute inset-x-0 top-0 h-2 transition-all duration-300 group-hover:h-3" style={{ background: o.color }} />
                            <div className="mt-2 flex items-start justify-between gap-4">
                                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" style={{ background: o.color, color: o.ink }}>
                                    <o.Icon className="h-8 w-8" />
                                </span>
                                <span aria-hidden="true" className="text-5xl font-black leading-none text-[#1A1A1A]/10">{String(i + 1).padStart(2, "0")}</span>
                            </div>
                            <h3 className="mt-5 text-xl font-extrabold leading-snug text-[#1A1A1A] md:text-2xl">{o.title}</h3>
                            <p className="mt-3 text-lg leading-relaxed text-[#1A1A1A]/80">{o.text}</p>
                        </article>
                    ))}
                </SwipeRow>

                <FadeUp className="mt-10">
                    <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-3xl border-2 border-brand-yellow bg-white p-6 text-center sm:flex-row sm:text-left">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-yellow text-[#1A1A1A]">
                            <CalendarDays className="h-7 w-7" />
                        </span>
                        <p className="text-lg leading-relaxed text-[#1A1A1A]/85">
                            All activities are fully <span className="font-bold text-[#1A1A1A]">customisable</span> based on employee skills, time, location, and your company&apos;s CSR &amp; ESG priorities.
                        </p>
                    </div>
                </FadeUp>
            </div>
        </section>
    );
}

export default function EmployeeVolunteeringProgramme() {
    return (
        <Layout>
            <HeroBanner
                badgeText="Magic Bus India Foundation"
                image="/ngo-images/8.jpg"
                title="Corporate Volunteering: Creating Purposeful Community Impact"
                subtitle="Collaborate with Magic Bus India Foundation to build meaningful employee volunteering experiences that improve engagement alongside supporting adolescents and youth from underserved groups all over India."
                description="A structured employee volunteering programme designed to align CSR and ESG priorities with measurable, on-ground community impact."
                ctas={[
                    { href: "#volunteering-opportunities", label: "Explore corporate volunteering opportunities at Magic Bus", variant: "primary", showArrow: true },
                    { href: "#contact-evp", label: "For Programme Enquiries" },
                ]}
            />

            <NeedSection />
            <WithMagicBusSection />
            <SdgSection />
            <OpportunitiesSection />

            <section className="overflow-hidden bg-white py-12 sm:py-20">
                <div className="mx-auto max-w-7xl px-6 lg:px-12">
                    <Heading lead="Days and Campaign-Based" accent="Engagements" />
                    <FadeUp className="mx-auto mt-6 max-w-4xl text-center">
                        <p className={BODY}>
                            As a reputed <span className="font-semibold">employee volunteering ngo</span>, we curate activities around observance days:
                        </p>
                    </FadeUp>
                    <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
                        {DAYS.map((day, i) => (
                            <FadeUp key={day} delay={0.08 * i} className="h-full">
                                <div className="flex h-full items-center gap-4 rounded-3xl border border-gray-200 bg-[#F7F7F5] p-5">
                                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-red text-white">
                                        <CalendarDays className="h-7 w-7" />
                                    </span>
                                    <p className="text-lg font-bold leading-snug text-[#1A1A1A] md:text-xl">{day}</p>
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                    <FadeUp className="mt-12">
                        <VolunteeringCalendar />
                    </FadeUp>
                    <FadeUp className="mt-8 text-center">
                        <a
                            href="/evp_calender.png"
                            download="Employee-Volunteering-Calendar-2026.png"
                            className="inline-flex items-center justify-center gap-3 rounded-full bg-brand-red px-7 py-4 text-lg font-bold leading-snug text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#b3181f]"
                        >
                            <Download className="h-5 w-5 shrink-0" />
                            Download Employee Volunteering Calendar 2026
                        </a>
                    </FadeUp>
                </div>
            </section>

            <section className="overflow-hidden bg-[#F7F7F5] py-12 sm:py-20">
                <div className="mx-auto max-w-7xl px-6 lg:px-12">
                    <Heading lead="Trusted by Leading" accent="Organisations" />
                    <FadeUp className="mt-6 text-center">
                        <p className={BODY}>Trusted by leading organisations for meaningful employee engagement.</p>
                    </FadeUp>
                </div>
                {/* Same big, slowly moving logo row as the Partner pages */}
                <div className="mt-8">
                    <LogoMarquee partners={PARTNER_LOGOS} rows={1} />
                </div>
            </section>

            <section id="contact-evp" className="relative scroll-mt-24 overflow-hidden bg-[#1A1A1A] py-14 sm:py-20">
                <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-yellow/10 blur-3xl" />
                <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-brand-red/10 blur-3xl" />
                <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-12">
                    <FadeUp className="mb-10 text-center">
                        <h2 className="text-4xl font-extrabold leading-tight text-white md:text-5xl">
                            Let&apos;s Join Hands for <span className="text-brand-yellow">Purposeful Volunteering</span>
                        </h2>
                    </FadeUp>
                    <FadeUp delay={0.08}>
                        <div className="group mx-auto flex max-w-2xl flex-col items-start gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-yellow/40 hover:bg-white/10 sm:flex-row sm:items-center sm:p-7">
                            <span className="shrink-0 rounded-xl bg-brand-yellow p-4">
                                <Mail className="h-6 w-6 text-brand-black" />
                            </span>
                            <div className="min-w-0 max-w-full flex-1">
                                <p className="mb-1 text-sm font-bold uppercase tracking-widest text-white/65">Programme Lead</p>
                                <p className="text-2xl font-extrabold text-white transition-colors group-hover:text-brand-yellow">Sangeeta Sishodia</p>
                                <p className="mt-1 text-lg leading-snug text-white/85">Manager – Corporate Employee Volunteering</p>
                                <a href="mailto:Sangeeta.sishodia@magicbusindia.org" className="mt-3 flex min-h-11 items-center text-[clamp(0.8rem,3.7vw,1.125rem)] font-bold text-brand-yellow hover:underline [overflow-wrap:anywhere]">
                                    Sangeeta.sishodia@magicbusindia.org
                                </a>
                                <a href="tel:+917715007354" className="inline-flex min-h-11 items-center gap-2 text-lg font-bold text-brand-yellow hover:underline">
                                    <Phone className="h-5 w-5 shrink-0" />
                                    +91 77150 07354
                                </a>
                            </div>
                            <ArrowRight className="hidden h-5 w-5 shrink-0 text-brand-yellow opacity-0 transition-opacity group-hover:opacity-100 sm:block" />
                        </div>
                    </FadeUp>
                </div>
            </section>

            <FAQSection
                items={evpFaq}
                title="Frequently Asked Questions (FAQs)"
                subtitle="Quick answers about formats, customisation, safety, and participation in Magic Bus corporate volunteering opportunities."
            />
        </Layout>
    );
}
