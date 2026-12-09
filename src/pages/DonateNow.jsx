// src/pages/DonateNow.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { animate, AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowLeft, ArrowRight, BookOpen, Briefcase, Bus, Check, ChevronDown, ChevronLeft, ChevronRight, CreditCard,
  ExternalLink, FileText, GraduationCap, Heart, HeartPulse, Info, Landmark, Mail, Maximize, Pause,
  Phone, Play, Receipt, ShieldCheck, Smartphone, User,
} from "lucide-react";
import Layout from "../components/Layout";
import CountOnView from "../components/ui/CountOnView";

/* ═══════════════════════ CONTENT ═══════════════════════ */

const DONATION_CONFIG = {
  "one-time": { amounts: [3000, 6000, 12000, 18000], default: 3000, min: 300 },
  monthly: { amounts: [800, 1000, 1500, 2000], default: 800, min: 600 },
};

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

const DONOR_EMAIL = "donors@magicbusindia.org";

/* the same figures that are shown on the Home and Adolescent Programme pages */
const NUMBERS = [
  { value: "40 Lakh", label: "Adolescents empowered*", color: "#FFCC04" },
  { value: "3.5 Lakh", label: "Youth empowered", color: "#21BDEA" },
  { value: "22", label: "States & UTs reached", color: "#FF4D52" },
  { value: "52%", label: "Girl participants in the Adolescent Programme", color: "#B3CC35" },
];

const SUPPORTS = [
  { title: "Primary & Secondary Education", text: "Quality learning for children", Icon: BookOpen, color: "#E12228", image: "/ngo-images/who-life-skills.jpg", alt: "School students presenting their work" },
  { title: "Regular Health Check-ups", text: "Medical support & nutrition", Icon: HeartPulse, color: "#B77900", image: "/ngo-images/our-approach-adolescent.jpg", alt: "Children playing outdoors with a mentor" },
  { title: "Transferable Skills & Youth Training", text: "Building future leaders", Icon: GraduationCap, color: "#0A7EA4", image: "/ngo-images/our-approach-livelihood.jpg", alt: "Young people in a training session" },
  { title: "Vocational Education & Skill Training", text: "Career opportunities", Icon: Briefcase, color: "#5B7A12", image: "/ngo-images/7.jpg", alt: "A group of trained young people" },
];

/* real stories, in the words used on the programme pages */
const STORIES = [
  {
    name: "Zafia", tag: "Adolescent Programme", image: "/testimonials/zafia.png",
    title: "Playing with Purpose: Meet Zafia",
    text: "When Zafia joined our Adolescent Programme, she discovered her potential through sport. With the help of Magic Bus trainers, she developed skills in communication, planning, and teamwork. Today, she speaks with confidence and leads with purpose, reflecting the transformative power of sport.",
    link: "https://www.linkedin.com/posts/magic-bus_magicbusindiafoundation-childhoodtolivelihood-activity-7392137703791935488-0KQa/",
  },
  {
    name: "Deepika", tag: "Adolescent Programme", image: "/testimonials/deepika.png",
    title: "Deepika: Our Kabaddi Champion Breaking Boundaries",
    text: "Deepika turned her fear into determination through our Adolescent Programme in Sricity, Andhra Pradesh. Through training in sports, she became a state-level Kabaddi player and improved her school attendance, inspiring change in her community with resilience and self-belief.",
    link: "https://www.instagram.com/p/DP3QkH0DDHt/",
  },
  {
    name: "Sakshi", tag: "Entrepreneurship Development Programme", image: "/testimonials/sakshi.png",
    title: "Sakshi Rokade, Pune: Boutique & Styling",
    text: "Sakshi’s entrepreneurial journey began with a passion for fashion. Through our Entrepreneurship Development Programme, Sakshi honed her skills in communication, problem solving, and the technical aspects of design making, helping her expand her customer base and deliver personalised looks.",
  },
  {
    name: "Rupaliben", tag: "Entrepreneurship Development Programme", image: "/testimonials/rupaliben.png", zoom: true,
    title: "Rupaliben Mayavanshi, Valsad: Stationery Shop",
    text: "After joining our Entrepreneurship Development Programme, Rupaliben acquired life skills and practical knowledge through leadership training. She launched and developed her own stationery shop as a nano-enterprise, establishing a reliable source of income and achieving financial stability for her family.",
  },
];

const CERTIFICATES = ["80G", "12A", "FCRA", "CSR-1", "GuideStar Gold", "ISO", "NGOsource Equivalency Determination", "NGO Darpan"];

const FAQS = [
  {
    question: "Can I cancel a donation that I’ve made?",
    category: "Refunds",
    answer: "For Indian donors, a refund is offered only where an error or technical reason has led to a double payment or an extra amount being donated. You can cancel your donation by sending a mail on donors@magicbusindia.org. For foreign donors, once funds are transferred a refund is not possible as per the Foreign Contribution (Regulation) Act, 2010 (FCRA).",
  },
  {
    question: "Will I get a receipt for my donation?",
    category: "Receipts",
    answer: "We will send you a receipt for your donation in the post and/or via email, according to your preferences.",
  },
  {
    question: "How do I ask for an 80(G) certificate?",
    category: "Tax",
    answer: "Tick “I would like to receive 80(G) Certificate” in the donation form, then enter your PAN number and the other details asked for.",
  },
  {
    question: "Who can I contact about a donation?",
    category: "Donor services",
    answer: "Email donors@magicbusindia.org or telephone the Magic Bus Donations Department on 022-62434825 / 022-62434826 during office hours (9 am to 6 pm, Monday to Friday).",
  },
];

/* ═══════════════════════ SMALL PIECES ═══════════════════════ */

const EASE = [0.16, 1, 0.3, 1];
const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} className={className} initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.65, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

/* a very faint grid behind some of the dark sections */
const GRID = {
  backgroundImage: "linear-gradient(to right, rgba(255,204,4,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,204,4,0.055) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
};

function Heading({ lead, accent, accentClass = "text-brand-yellow", children }) {
  return (
    <FadeUp className="mx-auto max-w-4xl text-center">
      <h2 className="text-3xl font-extrabold leading-tight text-white md:text-5xl">
        {lead} <span className={accentClass}>{accent}</span>
      </h2>
      <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-brand-red to-brand-yellow" />
      {children}
    </FadeUp>
  );
}

/* the amount rolls to its new value when it changes */
function RollingMoney({ value }) {
  const [shown, setShown] = useState(value);
  const last = useRef(value);
  useEffect(() => {
    const run = animate(last.current, value, {
      duration: 0.45,
      ease: "easeOut",
      onUpdate: (v) => {
        last.current = v;
        setShown(Math.round(v));
      },
    });
    return () => run.stop();
  }, [value]);
  return <>{money(shown)}</>;
}

const inputClass = (error, withIcon) =>
  `w-full rounded-xl border-2 bg-[#101010] py-3 text-base text-white outline-none transition [color-scheme:dark] placeholder:text-white/45 focus:ring-4 focus:ring-brand-yellow/25 ${withIcon ? "pl-12 pr-4" : "px-4"} ${
    error ? "border-brand-red" : "border-white/15 focus:border-brand-yellow"
  }`;

const ERROR = "mt-1 block text-sm font-semibold text-[#FF8A8E]";

function Field({ label, error, icon: Icon, className = "", ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-bold text-white/75">{label}</span>
      <span className="relative block">
        {Icon && <Icon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-yellow" />}
        <input {...props} aria-invalid={!!error} className={inputClass(error, !!Icon)} />
      </span>
      {error && <span className={ERROR}>{error}</span>}
    </label>
  );
}

function SelectField({ label, error, children, className = "", ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-bold text-white/75">{label}</span>
      <select {...props} aria-invalid={!!error} className={inputClass(error)}>
        {children}
      </select>
      {error && <span className={ERROR}>{error}</span>}
    </label>
  );
}

/* ═══════════════════════ DONATION FORM (three steps) ═══════════════════════ */

const STEPS = ["Your gift", "Your details", "Payment"];
const PAY = [
  { key: "card", label: "Card", Icon: CreditCard },
  { key: "upi", label: "UPI", Icon: Smartphone },
  { key: "netbanking", label: "Net Banking", Icon: Landmark },
];

/* a little road with the Magic Bus driving from stop to stop as the form is filled in */
function Road({ step, onStop }) {
  const at = Math.min(step, 2);
  return (
    <div className="mb-4">
      <div className="relative mx-[16.66%] h-11">
        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-white/15" />
        <motion.div className="absolute left-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-brand-red" initial={false} animate={{ width: `${at * 50}%` }} transition={{ duration: 0.7, ease: EASE }} />
        {[0, 1, 2].map((i) => (
          <span key={i} className={`absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 bg-[#1C1C1C] ${i <= at ? "border-brand-red" : "border-white/30"}`} style={{ left: `${i * 50}%` }} />
        ))}
        <motion.span
          className="absolute top-0 flex h-11 w-11 items-center justify-center rounded-full bg-brand-yellow shadow-lg ring-4 ring-[#1C1C1C]"
          initial={false}
          animate={{ left: `${at * 50}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
          style={{ marginLeft: "-1.375rem" }}
        >
          <Bus className="h-6 w-6 text-brand-black" />
        </motion.span>
      </div>
      <div className="mt-2 grid grid-cols-3 text-center">
        {STEPS.map((name, i) => (
          <button
            key={name}
            type="button"
            disabled={i >= at}
            onClick={() => onStop(i)}
            className={`text-sm font-bold leading-tight ${i === at ? "text-brand-yellow" : i < at ? "text-white underline underline-offset-4" : "text-white/45"}`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

function DonationForm({ gift, setGift }) {
  const { frequency, selected, custom } = gift;
  const config = DONATION_CONFIG[frequency];
  const amount = custom !== "" ? Number(custom) : Number(selected || 0);

  const [step, setStep] = useState(0);
  const [citizenship, setCitizenship] = useState("indian");
  const [form, setForm] = useState({ fullName: "", mobile: "", email: "", referral: "" });
  const [wants80G, setWants80G] = useState(false);
  const [tax, setTax] = useState({ panCard: "", dob: "", address: "", pincode: "", state: "", city: "" });
  const [method, setMethod] = useState("card");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const cardRef = useRef(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const goTo = (next) => {
    setStep(next);
    /* on a phone, bring the top of the card back into view for the new step */
    const top = cardRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 90) window.scrollBy({ top: top - 100, behavior: "smooth" });
  };

  const change = (setter) => (e) => {
    const { name, value } = e.target;
    setter((s) => ({ ...s, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const checkGift = () => (!amount || amount < config.min ? { amount: `Minimum donation for ${frequency} is ₹${config.min}` } : {});

  const checkDetails = () => {
    const errs = {};
    ["fullName", "mobile", "email"].forEach((k) => {
      if (!form[k].trim()) errs[k] = "Required";
    });
    if (wants80G) {
      ["panCard", "dob", "address", "pincode", "state", "city"].forEach((k) => {
        if (!tax[k].trim()) errs[k] = "Required";
      });
    }
    return errs;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = step === 0 ? checkGift() : step === 1 ? checkDetails() : { ...checkGift(), ...checkDetails() };
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (step < 2) return goTo(step + 1);
    setSubmitting(true);
    timer.current = setTimeout(() => {
      setSubmitting(false);
      goTo(3);
      /* NOTE: connect the real payment gateway here. Until then no money is taken. */
    }, 700);
  };

  const setFrequency = (f) => {
    setGift({ frequency: f, selected: DONATION_CONFIG[f].default, custom: "" });
    setErrors((er) => ({ ...er, amount: undefined }));
  };

  const slide = {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
    transition: { duration: 0.3, ease: EASE },
  };

  return (
    <div ref={cardRef} className="overflow-hidden rounded-3xl border border-white/15 bg-[#1C1C1C] text-white shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
      <div className="h-1.5 bg-gradient-to-r from-brand-red via-brand-yellow to-brand-red" />
      <form onSubmit={submit} noValidate className="p-5 sm:px-7 sm:py-5">
        <div className="mb-3 flex items-center justify-between gap-3 border-b border-white/10 pb-3">
          <p className="whitespace-nowrap text-xs font-extrabold uppercase tracking-[0.08em] text-brand-yellow min-[360px]:text-sm sm:tracking-[0.16em]">Your donation</p>
          <p className="whitespace-nowrap text-sm font-bold text-white/60">{step < 3 ? `Step ${step + 1} of 3` : "Done"}</p>
        </div>
        <Road step={step} onStop={goTo} />

        <AnimatePresence mode="wait" initial={false}>
          {step === 0 && (
            <motion.div key="gift" {...slide}>
              <div className="grid grid-cols-2 rounded-full border border-white/10 bg-[#101010] p-1.5" role="tablist" aria-label="How often">
                {[["one-time", "One-time"], ["monthly", "Monthly"]].map(([key, label]) => (
                  <button key={key} type="button" role="tab" aria-selected={frequency === key} onClick={() => setFrequency(key)} className="relative rounded-full py-2.5 text-base font-extrabold">
                    {frequency === key && <motion.span layoutId="freq-pill" className="absolute inset-0 rounded-full bg-brand-red shadow-md" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                    <span className={`relative flex items-center justify-center gap-2 ${frequency === key ? "text-white" : "text-white/70"}`}>
                      {key === "monthly" && <Heart className="h-4 w-4" />}
                      {label}
                    </span>
                  </button>
                ))}
              </div>

              <fieldset className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                <legend className="sr-only">Citizenship</legend>
                {[["indian", "I am an Indian citizen"], ["non-indian", "I am not an Indian citizen"]].map(([key, label]) => (
                  <label key={key} className="inline-flex cursor-pointer items-center gap-2 py-1 text-[15px] font-semibold">
                    <input type="radio" name="citizenship" className="h-5 w-5 accent-brand-red" checked={citizenship === key} onChange={() => setCitizenship(key)} />
                    {label}
                  </label>
                ))}
              </fieldset>
              {citizenship === "non-indian" && (
                <p className="mt-2 flex gap-2 rounded-2xl border border-brand-blue/40 bg-brand-blue/10 p-3 text-sm leading-relaxed text-white/90">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  Foreign donors: once funds are transferred, a refund is not possible as per the FCRA, 2010.
                </p>
              )}

              <p className="mb-2 mt-3 text-base font-extrabold">Choose an amount</p>
              <div className="grid grid-cols-2 gap-3">
                {config.amounts.map((a) => {
                  const on = custom === "" && selected === a;
                  return (
                    <motion.button
                      key={`${frequency}-${a}`}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setGift({ frequency, selected: a, custom: "" });
                        setErrors((er) => ({ ...er, amount: undefined }));
                      }}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.94 }}
                      className={`relative rounded-xl border-2 py-3 text-2xl font-black transition-colors ${
                        on ? "border-brand-red bg-brand-red text-white shadow-lg shadow-brand-red/30" : "border-white/15 bg-[#282828] text-white hover:border-brand-yellow"
                      }`}
                    >
                      {money(a)}
                      <AnimatePresence>
                        {on && (
                          <motion.span initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-yellow text-brand-black ring-4 ring-[#1C1C1C]">
                            <Check className="h-4 w-4" strokeWidth={3.5} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>

              <label className="mt-3 block">
                <span className="sr-only">Custom amount</span>
                <span className="relative block">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl font-black text-brand-yellow">{"₹"}</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder={`Other amount (min. ${config.min})`}
                    value={custom}
                    onChange={(e) => {
                      const v = e.target.value.replace(/[^\d]/g, "");
                      setGift({ frequency, selected: v === "" ? config.default : null, custom: v });
                      setErrors((er) => ({ ...er, amount: undefined }));
                    }}
                    className={`${inputClass(errors.amount, true)} text-lg font-bold`}
                  />
                </span>
              </label>
              {errors.amount && <p className={ERROR} role="alert">{errors.amount}</p>}
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="details" {...slide} className="grid gap-3 sm:grid-cols-2">
              <Field className="sm:col-span-2" icon={User} label="Full name *" name="fullName" autoComplete="name" value={form.fullName} onChange={change(setForm)} error={errors.fullName} />
              <Field icon={Phone} label="Mobile *" name="mobile" type="tel" inputMode="tel" autoComplete="tel" value={form.mobile} onChange={change(setForm)} error={errors.mobile} />
              <Field icon={Mail} label="Email ID *" name="email" type="email" autoComplete="email" value={form.email} onChange={change(setForm)} error={errors.email} />
              <SelectField className="sm:col-span-2" label="How did you know about us?" name="referral" value={form.referral} onChange={change(setForm)}>
                <option value="">Select</option>
                <option>Social Media</option>
                <option>Search</option>
                <option>Friend / Family</option>
                <option>Event</option>
                <option>Other</option>
              </SelectField>

              <label className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 text-base font-bold transition sm:col-span-2 ${wants80G ? "border-brand-yellow bg-brand-yellow/10" : "border-white/15 hover:border-brand-yellow"}`}>
                <input type="checkbox" className="h-5 w-5 shrink-0 accent-brand-red" checked={wants80G} onChange={(e) => setWants80G(e.target.checked)} />
                I would like to receive 80(G) Certificate
              </label>

              {wants80G && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
                  <Field label="PAN Card No. *" name="panCard" maxLength={10} value={tax.panCard} onChange={change(setTax)} error={errors.panCard} />
                  <Field label="Date of birth *" name="dob" type="date" max={new Date().toISOString().slice(0, 10)} value={tax.dob} onChange={change(setTax)} error={errors.dob} />
                  <Field className="sm:col-span-2" label="Address *" name="address" autoComplete="street-address" value={tax.address} onChange={change(setTax)} error={errors.address} />
                  <Field label="Pin code *" name="pincode" inputMode="numeric" autoComplete="postal-code" value={tax.pincode} onChange={change(setTax)} error={errors.pincode} />
                  <Field label="City *" name="city" value={tax.city} onChange={change(setTax)} error={errors.city} />
                  <SelectField className="sm:col-span-2" label="State *" name="state" value={tax.state} onChange={change(setTax)} error={errors.state}>
                    <option value="">Select</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </SelectField>
                </motion.div>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="pay" {...slide}>
              <div className="rounded-xl border border-white/10 bg-[#101010] p-5">
                <p className="text-sm font-bold uppercase tracking-widest text-white/60">{frequency === "monthly" ? "Your monthly gift" : "Your gift"}</p>
                <p className="mt-1 text-4xl font-black text-brand-yellow">{money(amount)}</p>
                <p className="mt-2 text-base leading-relaxed text-white/85 [overflow-wrap:anywhere]">
                  {form.fullName} &middot; {form.email}
                  {wants80G ? " · 80(G) certificate requested" : ""}
                </p>
              </div>
              <p className="mb-2 mt-5 text-base font-extrabold">Payment method</p>
              <div className="grid grid-cols-3 gap-3">
                {PAY.map(({ key, label, Icon }) => (
                  <motion.button
                    key={key}
                    type="button"
                    aria-pressed={method === key}
                    onClick={() => setMethod(key)}
                    whileTap={{ scale: 0.93 }}
                    className={`flex flex-col items-center gap-2 rounded-2xl border-2 px-1 py-4 text-center text-sm font-extrabold leading-tight transition-colors ${
                      method === key ? "border-brand-red bg-brand-red text-white shadow-lg" : "border-white/15 bg-[#282828] hover:border-brand-yellow"
                    }`}
                  >
                    <Icon className="h-7 w-7" />
                    {label}
                  </motion.button>
                ))}
              </div>
              <p className="mt-4 flex gap-2 rounded-2xl border border-brand-yellow/40 bg-brand-yellow/10 p-3 text-sm font-semibold leading-relaxed text-white/90">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                Online payment is not connected yet, so no money will be taken.
              </p>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="done" {...slide} className="py-4 text-center" role="status">
              <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }} className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-red text-white shadow-xl">
                <Heart className="h-10 w-10 fill-current" />
              </motion.span>
              <p className="mt-5 text-3xl font-black">Thank you, {form.fullName.split(" ")[0]}!</p>
              <p className="mt-3 text-lg leading-relaxed text-white/85">
                Online payment is not connected yet, so <strong>no money has been taken</strong>. To give {money(amount)}, please contact our Donations Department.
              </p>
              <a href={`mailto:${DONOR_EMAIL}`} className="mt-5 flex min-h-14 items-center justify-center gap-2 rounded-full bg-brand-red px-4 py-3 text-base font-bold text-white">
                <Mail className="h-5 w-5 shrink-0" />
                <span className="[overflow-wrap:anywhere]">{DONOR_EMAIL}</span>
              </a>
              <button type="button" onClick={() => goTo(0)} className="mt-4 text-base font-bold text-brand-yellow underline underline-offset-4">
                Back to the form
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {step < 3 && (
          <div className="mt-4 flex gap-3">
            {step > 0 && (
              <button type="button" onClick={() => goTo(step - 1)} aria-label="Back" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-white/20 bg-[#282828] transition hover:border-brand-yellow active:scale-95">
                <ArrowLeft className="h-6 w-6" />
              </button>
            )}
            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex h-14 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-brand-red px-4 text-lg font-black text-white shadow-xl shadow-brand-red/30 disabled:opacity-70"
            >
              <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/25 transition-all duration-700 group-hover:left-[110%]" />
              {step < 2 ? (
                <>
                  <span>Continue{step === 0 && amount ? <> with <RollingMoney value={amount} /></> : ""}</span>
                  <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                </>
              ) : (
                <>
                  <Heart className="h-5 w-5 shrink-0 fill-current" />
                  <span>{submitting ? "Processing…" : `Donate ${money(amount)}`}</span>
                </>
              )}
            </motion.button>
          </div>
        )}
      </form>
    </div>
  );
}

/* ═══════════════════════ SECTIONS ═══════════════════════ */

const TRUST_POINTS = [
  { Icon: ShieldCheck, title: "80G, 12A & FCRA", text: "Registered" },
  { Icon: Receipt, title: "Receipt", text: "For every donation" },
];

function Hero({ gift, setGift, formRef }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#101010]" style={{ marginTop: "var(--header-h, 113px)" }}>
      <motion.img
        src="/ngo-images/girl.jpeg"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.02 }}
        animate={{ scale: 1.12 }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#101010]/85 via-[#101010]/80 to-[#101010] lg:bg-gradient-to-r lg:from-[#101010] lg:via-[#101010]/80 lg:to-[#101010]/40" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 px-5 py-8 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0 lg:px-12 lg:py-8">
        {/* on a phone: headline, then the form, then the words. On a computer the form sits beside them,
            and the words stay put when the form grows taller */}
        <FadeUp className="lg:self-start lg:pt-10">
          <span className="inline-block rounded-full border-2 border-brand-yellow px-4 py-1.5 text-sm font-extrabold uppercase tracking-[0.18em] text-brand-yellow">Be a changemaker</span>
          <h1 className="mt-5 bg-gradient-to-r from-brand-red via-brand-yellow to-[#FFF6D5] bg-clip-text pb-1 text-4xl font-black leading-[1.1] text-balance text-transparent sm:text-5xl lg:text-6xl">
            Empower the Future of India with <span className="whitespace-nowrap">Magic Bus</span>
          </h1>
        </FadeUp>

        <div ref={formRef} id="donation-form" className="scroll-mt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <DonationForm gift={gift} setGift={setGift} />
        </div>

        <FadeUp className="lg:col-start-1 lg:self-start">
          <p className="max-w-xl text-lg leading-relaxed text-white/85 md:text-xl lg:mt-5">
            Every young person deserves an education and the chance to reach their full potential. Magic Bus works to make this possible, taking children and young people from childhood to livelihood. With your support, we can reach more of them and help them build a better future.
          </p>
          <ul className="mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
            {TRUST_POINTS.map(({ Icon, title, text }) => (
              <li key={title} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#1C1C1C]/90 px-4 py-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="min-w-0">
                  <span className="block text-base font-extrabold leading-snug text-white">{title}</span>
                  <span className="block text-sm leading-snug text-white/65">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}

/* jumping to a section leaves room for the bar of links that appears on computers */
const SECTION = "lg:scroll-mt-16";

function Numbers() {
  return (
    <section id="impact" className={`${SECTION} border-b border-white/10 bg-[#171717] py-12 sm:py-16`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <h2 className="sr-only">Our impact</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {NUMBERS.map((n, i) => (
            <FadeUp key={n.label} delay={0.08 * i} className="h-full">
              <div className="h-full overflow-hidden rounded-2xl border border-white/10 bg-[#1F1F1F] text-center transition hover:-translate-y-1 hover:border-white/30">
                <div className="h-1.5" style={{ background: n.color }} />
                <div className="px-3 py-6 sm:px-5">
                  <p className="text-3xl font-black leading-tight sm:text-5xl" style={{ color: n.color }}>
                    <CountOnView value={n.value} />
                  </p>
                  <p className="mx-auto mt-2 max-w-[16rem] text-sm font-semibold leading-snug text-white/75 sm:text-lg">{n.label}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-white/55">*Cumulative number of adolescents reached through Government Partnership programmes with Magic Bus.</p>
      </div>
    </section>
  );
}

/* four photo panels: the one you point at (or tap) opens up */
function Supports() {
  const [open, setOpen] = useState(0);
  return (
    <section id="support" className={`${SECTION} border-b border-white/10 py-14 sm:py-20`} style={GRID}>
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <Heading lead="What Will Your" accent="Donation Support?">
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-white/75 md:text-xl">Your contribution directly impacts the lives of children across India</p>
        </Heading>
        <FadeUp className="mt-10 flex flex-col gap-3 lg:h-[28rem] lg:flex-row">
          {SUPPORTS.map((s, i) => {
            const on = open === i;
            return (
              <button
                key={s.title}
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(i)}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                className={`group relative min-w-0 overflow-hidden rounded-2xl border-2 text-left transition-all duration-500 ease-out lg:h-full lg:basis-0 ${on ? "h-72 border-brand-red lg:grow-[3]" : "h-32 border-white/10 lg:grow"}`}
              >
                <img src={s.image} alt={s.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10" />
                <span className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-5 lg:flex-col lg:items-start">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-white shadow-lg" style={{ background: s.color }}>
                    <s.Icon className="h-7 w-7" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xl font-extrabold leading-snug text-white md:text-2xl">{s.title}</span>
                    <span className={`block overflow-hidden text-lg leading-snug text-white/85 transition-all duration-500 ${on ? "mt-2 max-h-20 opacity-100" : "max-h-0 opacity-0"}`}>{s.text}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </FadeUp>
      </div>
    </section>
  );
}

function Why({ onDonate }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const watching = useInView(videoRef, { margin: "-80px" });
  const stoppedByVisitor = useRef(false);

  /* plays only while it is on screen, unless the visitor paused it */
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (watching && !stoppedByVisitor.current) el.play().catch(() => {});
    else el.pause();
  }, [watching]);

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    stoppedByVisitor.current = !el.paused;
    if (el.paused) el.play();
    else el.pause();
  };

  const fullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (el.webkitEnterFullscreen) el.webkitEnterFullscreen(); // iOS Safari
  };

  return (
    <section className="border-b border-white/10 bg-[#171717] py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 lg:grid-cols-2 lg:px-12">
        <FadeUp>
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
            <video
              ref={videoRef}
              src="/ngo-videos/mbif-homepage-video.mp4"
              poster="/ngo-videos/mbif-homepage-video-poster.jpg"
              className="h-full w-full cursor-pointer object-cover"
              muted
              loop
              playsInline
              preload="none"
              onClick={toggle}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />
            <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"} className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-white transition hover:scale-110">
              {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
            </button>
            <button type="button" onClick={fullscreen} aria-label="Watch fullscreen" className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-brand-red">
              <Maximize className="h-5 w-5" />
            </button>
          </div>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="text-3xl font-extrabold leading-tight text-white md:text-5xl">
            Why Your <span className="text-brand-yellow">Donation Matters</span>
          </h2>
          <div className="mt-4 h-1.5 w-24 rounded-full bg-gradient-to-r from-brand-red to-brand-yellow" />
          <p className="mt-6 text-lg leading-relaxed text-white/80 md:text-xl">
            Your contribution will help us give young people the tools they need to succeed. Through our programmes, we empower young people with{" "}
            <strong className="text-white">life skills education</strong>, <strong className="text-white">education enhancement</strong>, and <strong className="text-white">livelihood skilling</strong> to equip them to break out of poverty and build a better life for themselves and their families.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-white/80 md:text-xl">
            Every donation can make a difference. Donate today and help us create a more just and equitable society for all.
          </p>
          <button type="button" onClick={onDonate} className="group mt-7 inline-flex min-h-14 items-center gap-2 rounded-full bg-brand-red px-8 py-3 text-lg font-black text-white shadow-xl transition hover:-translate-y-0.5 active:scale-95">
            Donate now
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </FadeUp>
      </div>
    </section>
  );
}

function Stories() {
  const [[index, dir], setState] = useState([0, 1]);
  const story = STORIES[index];
  const go = (d) => setState(([i]) => [(i + d + STORIES.length) % STORIES.length, d]);

  return (
    <section id="stories" className={`${SECTION} overflow-hidden border-b border-white/10 py-14 sm:py-20`} style={GRID}>
      <div className="mx-auto max-w-6xl px-5 lg:px-12">
        <Heading lead="Meet the Young People" accent="You Support" />

        <div className="mt-8 flex justify-center gap-3 sm:gap-6" role="group" aria-label="Choose a story">
          {STORIES.map((s, i) => (
            <motion.button key={s.name} type="button" onClick={() => setState([i, i > index ? 1 : -1])} aria-pressed={i === index} whileHover={{ y: -4 }} whileTap={{ scale: 0.92 }} className="flex flex-col items-center gap-2">
              <span className={`block h-16 w-16 overflow-hidden rounded-full ring-4 transition sm:h-20 sm:w-20 ${i === index ? "ring-brand-yellow" : "ring-white/15 grayscale"}`}>
                <img src={s.image} alt="" loading="lazy" decoding="async" className={`h-full w-full object-cover object-top ${s.zoom ? "scale-110" : ""}`} />
              </span>
              <span className={`text-sm font-bold sm:text-base ${i === index ? "text-brand-yellow" : "text-white/65"}`}>{s.name}</span>
            </motion.button>
          ))}
        </div>

        <div className="relative mx-auto mt-8 max-w-5xl">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.article
              key={story.name}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.3, ease: EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-3xl border border-white/10 bg-[#1F1F1F] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
            >
              <div className="h-72 overflow-hidden md:h-full md:min-h-[24rem]">
                <img src={story.image} alt={story.name} draggable="false" className={`h-full w-full object-cover object-top ${story.zoom ? "scale-110" : ""}`} />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-yellow">{story.tag}</p>
                <h3 className="mt-3 text-2xl font-extrabold leading-snug text-white md:text-3xl">{story.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-white/80">{story.text}</p>
                {story.link && (
                  <a href={story.link} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-lg font-bold text-brand-yellow hover:underline">
                    Read more <ExternalLink className="h-5 w-5" />
                  </a>
                )}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          {[[-1, ChevronLeft, "Previous story"], [1, ChevronRight, "Next story"]].map(([d, Icon, label]) => (
            <button key={label} type="button" onClick={() => go(d)} aria-label={label} className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/25 text-white transition hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-black active:scale-90">
              <Icon className="h-6 w-6" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section id="trust" className={`${SECTION} border-b border-white/10 bg-[#171717] py-14 sm:py-20`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <Heading lead="Give with" accent="Confidence" />
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
          <FadeUp className="h-full">
            <div className="flex h-full flex-col justify-between gap-7 rounded-3xl border border-white/10 bg-[#1F1F1F] p-6 sm:p-8">
              <div>
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-red text-white shadow-lg">
                  <ShieldCheck className="h-8 w-8" />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold text-white md:text-3xl">Our registrations and certificates</h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {CERTIFICATES.map((c) => (
                    <li key={c} className="rounded-full border border-white/15 bg-[#2A2A2A] px-4 py-2 text-base font-bold text-white transition hover:-translate-y-0.5 hover:border-brand-yellow">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
                <Link to="/certifications" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3 text-base font-bold text-white transition hover:-translate-y-0.5">
                  <ShieldCheck className="h-5 w-5" /> View certificates
                </Link>
                <Link to="/annual-reports" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-white/25 px-6 py-3 text-base font-bold text-white transition hover:border-brand-yellow">
                  <FileText className="h-5 w-5" /> Annual reports
                </Link>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="h-full">
            <div className="flex h-full flex-col justify-between gap-7 rounded-3xl bg-gradient-to-br from-brand-red to-[#a8161c] p-6 text-white shadow-xl sm:p-8">
              <div>
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-yellow text-brand-black shadow-lg">
                  <Phone className="h-8 w-8" />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold md:text-3xl">Donor Services</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/90">For any information relating to a donation. Office hours: 9 am to 6 pm, Monday to Friday.</p>
                <div className="mt-6 space-y-3">
                  <a href={`mailto:${DONOR_EMAIL}`} className="flex min-h-14 items-center gap-3 rounded-2xl bg-white px-4 py-3 text-base font-bold text-brand-red sm:text-lg">
                    <Mail className="h-5 w-5 shrink-0" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{DONOR_EMAIL}</span>
                  </a>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[["022-62434825", "+912262434825"], ["022-62434826", "+912262434826"]].map(([shown, tel]) => (
                      <a key={tel} href={`tel:${tel}`} className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 border-white/40 px-4 py-3 text-lg font-bold transition hover:bg-white/10">
                        <Phone className="h-5 w-5" /> {shown}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="border-t border-white/25 pt-5">
                <Link to="/refund-policy" className="inline-block text-base font-bold text-brand-yellow underline underline-offset-4">
                  Refunds &amp; cancellation policy
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* the answers stay in the page even while closed; opening one closes the others */
function Questions() {
  return (
    <section id="questions" className={`${SECTION} py-14 sm:py-20`} style={GRID}>
      <div className="mx-auto max-w-4xl px-5">
        <Heading lead="Donation" accent="Questions">
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-white/75 md:text-xl">Quick answers about refunds, receipts, 80(G) certificates and donor services.</p>
        </Heading>
        <div className="mt-10 space-y-3">
          {FAQS.map((f, i) => (
            <details key={f.question} name="donate-faq" open={i === 0} className="group rounded-2xl border border-white/10 bg-[#1F1F1F] open:border-brand-yellow">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-extrabold leading-snug text-white [&::-webkit-details-marker]:hidden">
                {f.question}
                <ChevronDown className="h-6 w-6 shrink-0 text-brand-yellow transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-base leading-relaxed text-white/80 [overflow-wrap:anywhere]">{f.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/contact" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-brand-red px-7 py-3 text-base font-bold text-white transition hover:-translate-y-0.5">
            Still have questions? Contact us <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const LINKS = [
  ["impact", "Impact"],
  ["support", "What you support"],
  ["stories", "Stories"],
  ["trust", "Trust & 80G"],
  ["questions", "Questions"],
];

/* once the form has scrolled away: on a computer a bar of section links with a Donate button
   appears under the header; on a phone a small Donate button follows at the bottom */
function FollowBar({ formRef, gift, onDonate }) {
  const [show, setShow] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const el = formRef.current;
    if (!el) return;
    const seen = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    seen.observe(el);
    return () => seen.disconnect();
  }, [formRef]);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, []);

  const amount = gift.custom !== "" ? Number(gift.custom) : Number(gift.selected || 0);
  const label = `Donate ${money(amount)}${gift.frequency === "monthly" ? " monthly" : ""}`;

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          key="top"
          aria-label="On this page"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-x-0 z-30 hidden border-b border-white/10 bg-[#101010]/95 backdrop-blur lg:block"
          style={{ top: "var(--header-h, 93px)" }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-12 py-2">
            <div className="flex gap-1">
              {LINKS.map(([id, text]) => (
                <button
                  key={id}
                  type="button"
                  aria-current={current === id ? "true" : undefined}
                  onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
                  className={`rounded-full px-4 py-2 text-base font-bold transition ${current === id ? "bg-white/10 text-brand-yellow" : "text-white/70 hover:text-white"}`}
                >
                  {text}
                </button>
              ))}
            </div>
            <button type="button" onClick={onDonate} className="flex items-center gap-2 rounded-full bg-brand-yellow px-6 py-2 text-base font-black text-brand-black transition hover:-translate-y-0.5 active:scale-95">
              <Heart className="h-5 w-5 fill-current" /> {label}
            </button>
          </div>
        </motion.nav>
      )}
      {show && (
        <motion.div key="bottom" initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-4 lg:hidden">
          <button type="button" onClick={onDonate} className="pointer-events-auto flex min-h-14 items-center gap-3 rounded-full bg-brand-red py-2 pl-6 pr-2 text-lg font-black text-white shadow-2xl ring-4 ring-black/60 active:scale-95">
            <span>{label}</span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-yellow text-brand-black">
              <Heart className="h-5 w-5 fill-current" />
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════ PAGE ═══════════════════════ */

export default function DonateNow() {
  const [gift, setGift] = useState({ frequency: "one-time", selected: DONATION_CONFIG["one-time"].default, custom: "" });
  const formRef = useRef(null);
  const toForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <Layout>
      <div className="min-h-screen bg-[#101010] text-white">
        <Hero gift={gift} setGift={setGift} formRef={formRef} />
        <Numbers />
        <Supports />
        <Why onDonate={toForm} />
        <Stories />
        <Trust />
        <Questions />
        <FollowBar formRef={formRef} gift={gift} onDonate={toForm} />
      </div>
    </Layout>
  );
}
