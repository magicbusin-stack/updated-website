import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Atom,
  Briefcase,
  CheckCircle2,
  Compass,
  Cpu,
  Leaf,
  Lightbulb,
  MonitorSmartphone,
  Sprout,
  Wallet,
} from "lucide-react";
import Layout from "../components/Layout";
import HeroBanner from "../components/HeroBanner";
import QuoteCard from "../components/ui/QuoteCard";
import usePageMeta from "../hooks/usePageMeta";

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

/* ═══════════════════════ CONTENT (from the Future Readiness document) ═══════════════════════ */

const ABOUT = [
  "The world is changing rapidly, shaped by technological advancements, environmental challenges and evolving career landscapes. Adolescents today face the challenge of navigating these changes while preparing for their future. To address this, we have designed our Future Readiness and Employability programmes.",
  "Future readiness is the combination of knowledge, mindsets and competencies that enables adolescents to navigate an ever-changing world. It prepares young people not only to adapt to change but also to recognise and make the most of emerging opportunities.",
  "Through our Future Readiness and Employability intervention, Magic Bus equips adolescents with essential competencies to make informed decisions, explore opportunities, navigate challenges and prepare for successful transitions into their future.",
];

/* the three forces named in the first paragraph */
const CHANGES = [
  { Icon: Cpu, label: "Technological advancements", color: "#21BDEA" },
  { Icon: Leaf, label: "Environmental challenges", color: "#A6CE39" },
  { Icon: Briefcase, label: "Evolving career landscapes", color: "#FFCC04" },
];

const OFFERINGS = [
  {
    short: "Digital & AI Literacy",
    title: "Digital & AI Literacy",
    tagline: "Building confident, safe and responsible digital citizens",
    Icon: MonitorSmartphone,
    color: "#21BDEA",
    ink: "#1A1A1A",
    intro:
      "As technology becomes an integral part of everyday life, adolescents need the skills to navigate the digital world effectively. This programme enables young people to use digital technologies and Artificial Intelligence (AI) with confidence, responsibility and critical awareness.",
    lead: "Adolescents learn to:",
    points: [
      "Stay safe online and protect their privacy.",
      "Identify misinformation and evaluate digital content critically.",
      "Understand AI, algorithmic bias and ethical technology use.",
      "Develop responsible digital behaviours and digital citizenship.",
      "Use digital tools purposefully for learning, productivity and problem-solving.",
    ],
  },
  {
    short: "Career Exploration",
    title: "Career Exploration",
    tagline: "Enabling informed decisions about education, skills and careers",
    Icon: Compass,
    color: "#FFCC04",
    ink: "#1A1A1A",
    intro:
      "It is important for adolescents to be aware of the diverse opportunities available beyond traditional career paths. This programme helps them explore future-ready careers, understand industry demands and make informed choices about their educational and professional journeys.",
    lead: "Adolescents gain:",
    points: [
      "Exposure to diverse career pathways and emerging occupations.",
      "Awareness of education, skilling and vocational opportunities.",
      "Essential employability and workplace readiness skills.",
      "Goal-setting and career-planning competencies.",
      "Practical tools to create actionable career roadmaps.",
    ],
  },
  {
    short: "Green Skills",
    title: "Green Skills",
    tagline: "Creating environmentally conscious and responsible changemakers",
    Icon: Sprout,
    color: "#A6CE39",
    ink: "#1A1A1A",
    intro:
      "Environmental sustainability is becoming an increasingly important life and workplace competency. This module encourages adolescents to adopt sustainable practices while understanding their role in protecting natural resources and building resilient communities.",
    lead: "Adolescents learn to:",
    points: [
      "Practise responsible waste, water and resource management.",
      "Develop environmentally sustainable habits in daily life.",
      "Participate actively in school and community environmental initiatives.",
      "Understand climate and environmental challenges affecting their communities.",
      "Explore emerging green jobs and sustainable livelihood opportunities.",
    ],
    feature: {
      title: "Activation of Eco Clubs in Schools",
      text: "In alignment with the Government of India's Eco Clubs for Mission LiFE initiative, Magic Bus supports schools in activating and strengthening existing Eco Clubs as platforms for student-led environmental action. Through these clubs, adolescents are encouraged to develop environmentally responsible behaviours, participate in hands-on sustainability activities, conserve natural resources and engage their families and communities in promoting sustainable lifestyles. This approach fosters environmental awareness, leadership, collective responsibility and meaningful community action.",
    },
  },
  {
    short: "Financial Literacy",
    title: "Financial Literacy",
    tagline: "Empowering informed and responsible financial decision-making",
    Icon: Wallet,
    color: "#FF7A1A",
    ink: "#1A1A1A",
    intro:
      "Financial knowledge is a critical life skill that enables young people to make smarter decisions about their future. This programme builds practical understanding and responsible financial behaviours that support long-term well-being and financial independence.",
    lead: "Adolescents develop skills in:",
    points: [
      "Saving, budgeting and financial goal-setting.",
      "Understanding loans, interest and responsible borrowing.",
      "Accessing scholarships, government schemes and financial support opportunities.",
      "Using digital payment platforms safely and securely.",
      "Making informed decisions about spending and money management.",
    ],
  },
  {
    short: "Entrepreneurial Mindset",
    title: "Entrepreneurial Mindset",
    tagline: "Building innovators, problem-solvers and opportunity seekers",
    Icon: Lightbulb,
    color: "#E01085",
    ink: "#FFFFFF",
    intro:
      "An entrepreneurial mindset equips adolescents to adapt, innovate and create value in any career path. This programme encourages adolescents to identify opportunities, think creatively and take initiative to solve real-world challenges. Whether pursuing employment, higher education or self-employment, adolescents learn to become proactive contributors capable of driving positive change in their communities and workplaces.",
    lead: "Adolescents strengthen:",
    points: [
      "Creative thinking and innovation skills.",
      "Problem-solving and opportunity identification.",
      "Decision-making and calculated risk-taking abilities.",
      "Resourcefulness, resilience and initiative.",
      "Leadership and collaboration skills.",
    ],
  },
  {
    short: "STEAM",
    title: "STEAM",
    tagline: "Empowering adolescents to become creative thinkers, problem-solvers and innovators of tomorrow",
    Icon: Atom,
    color: "#E12228",
    ink: "#FFFFFF",
    intro:
      "Magic Bus integrates Life Skills Learning with STEAM (Science, Technology, Engineering, Arts and Mathematics) to create holistic and experiential learning opportunities. Through hands-on activities, project-based learning and collaborative challenges such as Challenge-Up, adolescents apply their knowledge to real-life situations and develop innovative solutions.",
    lead: "Adolescents learn to:",
    points: [
      "Think critically, solve problems and approach challenges creatively.",
      "Communicate effectively and collaborate in teams.",
      "Build adaptability and resilience in the face of change.",
      "Use technology responsibly and make informed decisions.",
      "Understand the relationship between people and the environment and explore sustainable solutions.",
    ],
  },
];

const PREPARING = [
  "By integrating Digital & AI Literacy, Career Exploration, Green Skills, Financial Literacy, Entrepreneurial Mindset development and STEAM learning integrated with life skills, Magic Bus's Future Skills programme prepares adolescents to navigate uncertainty, embrace opportunities and succeed in an ever-evolving world.",
  "The intervention hence fosters the knowledge, attitudes and practical competencies needed to build meaningful careers, make informed life choices and become responsible, confident and future-ready citizens.",
];

/* Testimonials: the document has the heading but no quotes yet. Add { quote, name, role, image } here and the section appears by itself. */
const TESTIMONIALS = [];

/* ═══════════════════════ SECTIONS ═══════════════════════ */

/* the three ingredients of future readiness named in the document, as three overlapping circles */
function IngredientsGraphic() {
  const circles = [
    { cx: 200, cy: 128, fill: "#21BDEA", label: "Knowledge", lx: 200, ly: 82 },
    { cx: 128, cy: 242, fill: "#FFCC04", label: "Mindsets", lx: 88, ly: 288 },
    { cx: 272, cy: 242, fill: "#E01085", label: "Competencies", lx: 316, ly: 288 },
  ];
  return (
    <svg viewBox="0 0 400 380" className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label="Future readiness is the combination of knowledge, mindsets and competencies">
      {circles.map((c, i) => (
        <motion.circle
          key={c.label}
          cx={c.cx}
          cy={c.cy}
          r="112"
          fill={c.fill}
          fillOpacity="0.82"
          style={{ mixBlendMode: "multiply" }}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.15 * i }}
          transformOrigin={`${c.cx}px ${c.cy}px`}
        />
      ))}
      {circles.map((c) => (
        <text key={c.label} x={c.lx} y={c.ly} textAnchor="middle" fill="#1A1A1A" style={{ fontSize: 22, fontWeight: 800 }}>
          {c.label}
        </text>
      ))}
      <circle cx="200" cy="205" r="42" fill="#fff" />
      <text x="200" y="200" textAnchor="middle" fill="#E12228" style={{ fontSize: 17, fontWeight: 800 }}>
        Future
      </text>
      <text x="200" y="221" textAnchor="middle" fill="#E12228" style={{ fontSize: 17, fontWeight: 800 }}>
        ready
      </text>
    </svg>
  );
}

function AboutSection() {
  return (
    <section className="overflow-hidden bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <FadeUp>
          <h2 className="max-w-4xl text-4xl font-extrabold leading-tight text-[#1A1A1A] md:text-5xl">
            About the <span className="text-brand-red">programme</span>
          </h2>
          <div className="mt-4 h-1.5 w-24 rounded-full bg-brand-yellow" />
        </FadeUp>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-6">
            <FadeUp>
              <p className="text-lg leading-relaxed text-[#1A1A1A]/85 md:text-xl">{ABOUT[0]}</p>
            </FadeUp>
            <FadeUp delay={0.05}>
              <ul className="grid gap-3 sm:grid-cols-3">
                {CHANGES.map((c) => (
                  <li key={c.label} className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-[#F7F7F5] p-4 shadow-sm">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#1A1A1A]" style={{ background: c.color }}>
                      <c.Icon className="h-6 w-6" />
                    </span>
                    <span className="text-[15px] font-bold leading-snug text-[#1A1A1A]">{c.label}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="text-lg leading-relaxed text-[#1A1A1A]/85 md:text-xl">{ABOUT[1]}</p>
            </FadeUp>
            <FadeUp delay={0.15}>
              <p className="text-lg leading-relaxed text-[#1A1A1A]/85 md:text-xl">{ABOUT[2]}</p>
            </FadeUp>
          </div>
          <FadeUp delay={0.1}>
            <div className="rounded-3xl bg-[#F7F7F5] p-5 shadow-sm ring-1 ring-gray-200/70 sm:p-8">
              <IngredientsGraphic />
              <p className="mt-2 text-center text-[15px] font-bold uppercase tracking-[0.16em] text-[#1A1A1A]/60">What future readiness combines</p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function OfferingsSection() {
  const [active, setActive] = useState(0);
  const panelRef = useRef(null);
  const choose = (i) => {
    setActive(i);
    requestAnimationFrame(() => {
      const el = panelRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.65 || r.bottom < 80) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };
  /* arrow keys move between the tabs */
  const onKey = (e) => {
    const n = OFFERINGS.length;
    if (["ArrowDown", "ArrowRight"].includes(e.key)) choose((active + 1) % n);
    else if (["ArrowUp", "ArrowLeft"].includes(e.key)) choose((active - 1 + n) % n);
    else return;
    e.preventDefault();
  };

  return (
    <section id="offerings" className="scroll-mt-24 overflow-hidden bg-[#F7F7F5] py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <FadeUp className="text-center">
          <h2 className="text-4xl font-extrabold leading-tight text-[#1A1A1A] md:text-5xl">
            Our programme <span className="text-brand-red">offerings</span>
          </h2>
          <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-brand-yellow" />
        </FadeUp>

        <div className="mt-10 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8">
          <FadeUp>
            <div role="tablist" aria-label="Programme offerings" aria-orientation="vertical" onKeyDown={onKey} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:sticky lg:top-28">
              {OFFERINGS.map((o, i) => {
                const on = i === active;
                return (
                  <button
                    key={o.short}
                    type="button"
                    role="tab"
                    id={`offer-tab-${i}`}
                    aria-selected={on}
                    aria-controls={`offer-panel-${i}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => choose(i)}
                    className={`flex items-center gap-3 rounded-2xl border-2 p-3 text-left shadow-sm transition duration-300 sm:p-4 ${
                      on ? "border-[#1A1A1A] bg-white shadow-md lg:translate-x-1" : "border-transparent bg-white/70 hover:bg-white hover:shadow"
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12" style={{ background: o.color, color: o.ink }}>
                      <o.Icon className="h-6 w-6" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#1A1A1A]/50">{i + 1}</span>
                      <span className="block text-[15px] font-extrabold leading-snug text-[#1A1A1A] sm:text-base">{o.short}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </FadeUp>

          <div ref={panelRef} className="scroll-mt-28">
            {OFFERINGS.map((o, i) =>
              i === active ? (
                <motion.article
                  key={o.short}
                  role="tabpanel"
                  id={`offer-panel-${i}`}
                  aria-labelledby={`offer-tab-${i}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
                  style={{ background: `linear-gradient(180deg, ${o.color}22 0%, #ffffff 36%)` }}
                >
                  <span className="absolute inset-x-0 top-0 h-2" style={{ background: o.color }} />
                  <div className="flex items-start gap-4 sm:gap-5">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-md sm:h-20 sm:w-20" style={{ background: o.color, color: o.ink }}>
                      <o.Icon className="h-8 w-8 sm:h-10 sm:w-10" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#1A1A1A]/55">Offering {i + 1}</p>
                      <h3 className="text-2xl font-extrabold leading-tight text-[#1A1A1A] md:text-3xl">{o.title}</h3>
                      <p className="mt-2 text-lg font-bold leading-snug text-[#1A1A1A]">{o.tagline}</p>
                    </div>
                  </div>

                  <p className="mt-6 text-lg leading-relaxed text-[#1A1A1A]/85">{o.intro}</p>

                  <p className="mt-6 text-lg font-extrabold text-[#1A1A1A]">{o.lead}</p>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {o.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" style={{ color: o.color === "#FFCC04" ? "#C99A00" : o.color }} />
                        <span className="text-[17px] leading-snug text-[#1A1A1A]/90">{p}</span>
                      </li>
                    ))}
                  </ul>

                  {o.feature && (
                    <div className="mt-6 rounded-2xl bg-[#1A1A1A] p-5 text-white shadow-lg sm:p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#1A1A1A]" style={{ background: o.color }}>
                          <Leaf className="h-6 w-6" />
                        </span>
                        <h4 className="text-xl font-extrabold leading-snug">{o.feature.title}</h4>
                      </div>
                      <p className="mt-4 text-[17px] leading-relaxed text-white/90">{o.feature.text}</p>
                    </div>
                  )}
                </motion.article>
              ) : (
                /* the other offerings stay in the page (hidden) so all the text is still there for search engines and screen readers */
                <article key={o.short} role="tabpanel" id={`offer-panel-${i}`} aria-labelledby={`offer-tab-${i}`} hidden>
                  <h3>{o.title}</h3>
                  <p>{o.tagline}</p>
                  <p>{o.intro}</p>
                  <p>{o.lead}</p>
                  <ul>
                    {o.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {o.feature && (
                    <div>
                      <h4>{o.feature.title}</h4>
                      <p>{o.feature.text}</p>
                    </div>
                  )}
                </article>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function PreparingSection() {
  return (
    <section className="overflow-hidden bg-[#1A1A1A] py-12 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <FadeUp>
          <h2 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl">
            Preparing adolescents for <span className="text-brand-yellow">tomorrow</span>
          </h2>
          <div className="mt-4 h-1.5 w-24 rounded-full bg-brand-yellow" />
        </FadeUp>

        <FadeUp className="mt-8">
          <p className="max-w-5xl text-lg leading-relaxed text-white/90 md:text-xl">{PREPARING[0]}</p>
        </FadeUp>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {OFFERINGS.map((o, i) => (
            <FadeUp key={o.short} delay={0.05 * i} className="h-full">
              <div className="flex h-full items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: o.color, color: o.ink }}>
                  <o.Icon className="h-6 w-6" />
                </span>
                <span className="text-[15px] font-bold leading-snug sm:text-base">{o.short}</span>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp className="mt-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-red via-[#C41A1F] to-[#7F0F13] p-7 shadow-xl sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-yellow/25 blur-3xl" />
            <p className="relative max-w-4xl text-xl font-bold leading-relaxed sm:text-2xl sm:leading-relaxed">{PREPARING[1]}</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  if (!TESTIMONIALS.length) return null;
  return (
    <section className="overflow-hidden bg-[#F7F7F5] py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <FadeUp className="text-center">
          <h2 className="text-4xl font-extrabold leading-tight text-[#1A1A1A] md:text-5xl">
            <span className="text-brand-red">Testimonials</span>
          </h2>
        </FadeUp>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <FadeUp key={t.name} className="h-full">
              <QuoteCard quote={t.quote} name={t.name} role={t.role} image={t.image} initial={t.name?.[0]} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FutureReadiness() {
  usePageMeta({
    title: "Future Readiness and Employability Skills | Magic Bus",
    description:
      "Magic Bus equips adolescents with digital and AI literacy, career exploration, green, financial and entrepreneurial skills and STEAM to prepare for their future.",
  });
  return (
    <Layout>
      <HeroBanner
        badgeText="Adolescent Programme"
        image="/ngo-images/who-digital.jpg"
        title="Future Readiness and Employability Skills"
        titleSizeClassName="text-4xl md:text-5xl lg:text-6xl"
        subtitle="Equipping adolescents with the skills, knowledge and mindsets to thrive in a rapidly changing world."
        ctas={[{ href: "#offerings", label: "Our programme offerings", variant: "primary", showArrow: true }]}
      />
      <AboutSection />
      <OfferingsSection />
      <PreparingSection />
      <TestimonialsSection />
    </Layout>
  );
}
