// artifacts/route2migrate/src/pages/blogging/CELPIP.tsx

import { useRef, useState, useEffect, type ReactNode } from "react";
import { Link } from "wouter";
import { motion, useInView, MotionConfig, type Variants } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  ArrowRight, BookOpen, CalendarDays, CheckCircle, ChevronDown, ClipboardList, Clock, ExternalLink,
  Globe, GraduationCap, Headphones, Layers, MessageSquare, Mic, Monitor, PenLine, Phone, Quote,
  ShieldCheck, Sparkles, Target, Timer, Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import jasmineAvatar from "@/assets/Jasmine_Rahman_Avatar.png";
import tasmiahAvatar from "@/assets/Tasmiah Tanjeen.png";
import celpipServiceImg from "@/assets/Services/CELPIP.png";
import celpipLogo from "@/assets/Celpip_Logo.png";
import celpipNetworkBadge from "@/assets/CELPIP_Network_Badge.png";

const REGISTRATION_URL = "https://forms.gle/7wFudh4kSAGbp3Vm9";
const PHONE_DISPLAY = "+880 1896-060702";
const PHONE_URL = "tel:+8801896060702";
const WHATSAPP_URL = "https://wa.me/8801896060702";
const CELPIP_AGENT_DIRECTORY = "https://www.celpip.ca/celpip-for-agents/";

// WCAG 2.4.7 — clearly visible keyboard focus indicators on every interactive control.
const focusLight =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2 focus-visible:rounded-full";
const focusDark =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#3b0a0a] focus-visible:rounded-full";

const easeOut = { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const };
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: easeOut },
};
const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: easeOut },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? "visible" : "hidden"} className={className}>
      {children}
    </motion.div>
  );
}

function TypeEffect({ text, className = "", speed = 45 }: { text: string; className?: string; speed?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [hideCursor, setHideCursor] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView && !started) {
      setStarted(true);
    }
  }, [inView, started]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [started, text, speed]);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setHideCursor(true), 2400);
    return () => clearTimeout(t);
  }, [done]);

  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      <span className="sr-only">{text}</span>
      {/* Invisible spacer mirrors the caret's inline box (w-[3px] + ml-1) so the
          layout already reserves room for it — otherwise the caret overflows the
          reserved text width and wraps onto the next line once the full text is
          typed. Keeps the caret glued to the last typed character on the same line. */}
      <span className="invisible" aria-hidden="true">
        {text}
        <span className="inline-block w-[3px] h-[0.9em] ml-1 align-middle" />
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        {displayed}
        {!hideCursor && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
            className="inline-block w-[3px] h-[0.9em] bg-primary ml-1 align-middle"
          />
        )}
      </span>
    </span>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

function MaroonTexture() {
  return (
    <div
      className="absolute inset-0 opacity-10 [background-image:repeating-linear-gradient(45deg,rgba(255,255,255,0.15)_0,rgba(255,255,255,0.15)_1px,transparent_0,transparent_50%)] [background-size:12px_12px]"
      aria-hidden="true"
    />
  );
}

// Inline SVG Canada flag — flag emojis render as bare "CA" letters on Windows browsers.
function CanadaFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true" focusable="false">
      <path fill="#D52B1E" d="M4 5C1.791 5 0 6.791 0 9v18c0 2.209 1.791 4 4 4h6V5H4zm28 0h-6v26h6c2.209 0 4-1.791 4-4V9c0-2.209-1.791-4-4-4z" />
      <path fill="#EEE" d="M10 5h16v26H10z" />
      <path fill="#D52B1E" d="M18.615 22.113c1.198.139 2.272.264 3.469.401l-.305-1.002c-.049-.176.021-.368.159-.476l3.479-2.834-.72-.339c-.317-.113-.23-.292-.115-.722l.531-1.936-2.021.427c-.197.03-.328-.095-.358-.215l-.261-.911-1.598 1.794c-.227.288-.687.288-.544-.376l.683-3.634-.917.475c-.257.144-.514.168-.657-.089l-1.265-2.366v.059-.059l-1.265 2.366c-.144.257-.401.233-.658.089l-.916-.475.683 3.634c.144.664-.317.664-.544.376l-1.598-1.793-.26.911c-.03.12-.162.245-.359.215l-2.021-.427.531 1.936c.113.43.201.609-.116.722l-.72.339 3.479 2.834c.138.107.208.3.158.476l-.305 1.002 3.47-.401c.106 0 .176.059.175.181l-.214 3.704h.956l-.213-3.704c.002-.123.071-.182.177-.182z" />
    </svg>
  );
}

function ScrollingBadges({ badges }: { badges: string[] }) {
  const doubled = [...badges, ...badges];
  return (
    <div className="group relative w-full">
      <style>{`
        @keyframes r2mHeroPillScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .r2m-hero-pill-track {
            animation: none !important;
            flex-wrap: wrap;
            justify-content: center;
            width: 100%;
          }
        }
      `}</style>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-white to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-white to-transparent" aria-hidden="true" />
      <div className="overflow-hidden py-1">
        <div
          className="r2m-hero-pill-track flex w-max items-center gap-2 sm:gap-3 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
          style={{ animation: "r2mHeroPillScroll 24s linear infinite" }}
        >
          {doubled.map((badge, i) => (
            <span
              key={`${badge}-${i}`}
              aria-hidden={i >= badges.length ? true : undefined}
              className="shrink-0 whitespace-nowrap inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-primary border border-primary/25 px-4 py-2 rounded-full bg-primary/5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" aria-hidden="true" />
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const heroStats = [
  { val: 8, suf: "", label: "Live Online Classes" },
  { val: 16, suf: "", label: "Hours of Live Instruction" },
  { val: 4, suf: "", label: "Skills Covered (L·R·W·S)" },
  { val: 2, suf: "", label: "Full-Length Mock Tests" },
];

const heroBadges = [
  "8 Live Online Classes",
  "16 Hours of Training",
  "4-Week Structured Curriculum",
  "2 Full-Length Mock Tests",
  "Study Material Included",
  "Personalized Feedback",
  "Small Interactive Batches",
  "All 4 Skills — L·R·W·S",
  "Certified CELPIP Instructors",
];

const celpipFacts = [
  { custom: "IRCC", l: "Designated for PR & citizenship applications" },
  { custom: "~3 Hours", l: "All four skills in a single sitting" },
  { custom: "100%", l: "Computer-delivered, start to finish" },
  { custom: "2–4 Days", l: "Results available online (business days)" },
  { custom: "1–12", l: "Score scale mapped to the CLB" },
  { custom: "Canadian", l: "Everyday contexts & accents" },
];

const whyCelpip = [
  {
    icon: Monitor,
    title: "One Sitting, One Day",
    desc: "Listening, Reading, Writing and Speaking are all completed in a single computer session of about three hours — no separate speaking appointment to schedule or travel to.",
  },
  {
    icon: Mic,
    title: "No Face-to-Face Examiner",
    desc: "You speak into a headset, not to a stranger across a desk. For the many capable test-takers who freeze in live interviews, this alone is worth points.",
  },
  {
    icon: Globe,
    title: "Canadian English, Canadian Contexts",
    desc: "The accents, scenarios and vocabulary come from daily life in Canada — the same English you will actually use after you land.",
  },
  {
    icon: Clock,
    title: "Fast Results",
    desc: "CELPIP scores are typically released within 2–4 business days — helpful when Express Entry deadlines or ITA expiry dates are close.",
  },
];

const comparisonRows = [
  {
    label: "Best fit for Canadian immigration",
    celpip: "Built for Canada — IRCC-designated for PR & citizenship applications",
    ielts: "Accepted, but designed for global use",
    toefl: "Built for US university admissions — not accepted for Canadian PR",
    pte: "Accepted via PTE Core (since 2024) — short track record in Canada",
  },
  {
    label: "Exam-day experience",
    celpip: "One relaxed sitting — all four skills, under 3 hours, on one computer",
    ielts: "Speaking is a separate face-to-face appointment, often on another day",
    toefl: "Single sitting, but heavy academic format",
    pte: "Single sitting, AI-scored",
  },
  {
    label: "Speaking test",
    celpip: "Recorded on computer — no examiner staring at you",
    ielts: "Live interview with an examiner evaluating your every word",
    toefl: "Recorded spoken responses",
    pte: "Recorded, AI-scored",
  },
  {
    label: "English you are tested on",
    celpip: "Everyday Canadian English — the exact English you will use after landing",
    ielts: "International topics with mixed accents",
    toefl: "Campus and lecture-style academic English",
    pte: "International general English",
  },
  {
    label: "Writing experience",
    celpip: "Typed — draft, edit and finish faster under time pressure",
    ielts: "Handwritten on paper unless you pay for computer-delivered",
    toefl: "Typed",
    pte: "Typed",
  },
  {
    label: "How fast results arrive",
    celpip: "2–4 business days — ideal for Express Entry deadlines",
    ielts: "Up to ~13 days on paper; faster on computer",
    toefl: "Usually about a week",
    pte: "Usually about 2 days",
  },
  {
    label: "Score clarity for IRCC",
    celpip: "1–12 per skill maps directly onto the CLB scale IRCC uses for your points",
    ielts: "0–9 bands must be converted to CLB",
    toefl: "0–120 points must be converted",
    pte: "10–90 points must be converted",
  },
];

const comparisonNotes = [
  "TOEFL is built for university admissions — it is not among the tests IRCC accepts for permanent residence programs.",
  "IELTS Academic is for study; IRCC requires IELTS General Training for PR applications.",
  "PTE Core was added to IRCC's accepted tests in 2024 — newer on the market, with fewer preparation resources available.",
  "Whichever test you choose, scores are valid for two years for immigration purposes.",
];

const courseIncludes = [
  {
    icon: Users,
    title: "8 Live Online Classes (16 Hours)",
    desc: "Eight live sessions — sixteen hours of guided, interactive instruction. Real teaching, not recorded videos.",
  },
  {
    icon: BookOpen,
    title: "Complete 4-Module Preparation",
    desc: "Listening, Reading, Writing and Speaking covered end to end, aligned to the official CELPIP test format.",
  },
  {
    icon: Target,
    title: "Strategies for Every Question Type",
    desc: "Practical, question-type-by-question-type strategies, so you always know exactly what each task is looking for.",
  },
  {
    icon: PenLine,
    title: "Personalized Writing & Speaking Feedback",
    desc: "Your written and spoken responses reviewed individually, with clear feedback on what to fix and how to reach the next level.",
  },
  {
    icon: Timer,
    title: "2 Full-Length Mock Tests",
    desc: "Two complete CELPIP simulations under real exam conditions — so test day feels like practice day.",
  },
  {
    icon: MessageSquare,
    title: "Small, Interactive Class Environment",
    desc: "Small batches with room to ask questions, speak up, and be heard — not a webinar with hundreds of attendees.",
  },
];

const courseModules = [
  {
    id: "listening",
    num: "01",
    icon: Headphones,
    title: "Listening",
    desc: "Train your ear for everyday Canadian contexts — conversations, news items and problem-solving dialogues, with note-taking strategies that hold up under time pressure.",
    topics: [
      "Note-taking strategies for every listening part",
      "Canadian accents and real-life contexts",
      "Catching main ideas, details and speaker intent",
      "Timed strategy drills with live review",
    ],
  },
  {
    id: "reading",
    num: "02",
    icon: BookOpen,
    title: "Reading",
    desc: "Read with purpose, not panic — skimming, scanning and elimination techniques that locate answers fast across every passage type.",
    topics: [
      "Skimming & scanning techniques",
      "Reading for detail, viewpoint and inference",
      "Time management across all reading parts",
      "Elimination tactics for tricky answer choices",
    ],
  },
  {
    id: "writing",
    num: "03",
    icon: PenLine,
    title: "Writing",
    desc: "Both writing tasks mastered end to end — emails that hit every point, and survey responses with a clear, well-supported position.",
    topics: [
      "Task 1: email structure, tone & content",
      "Task 2: survey response frameworks",
      "Grammar, cohesion & vocabulary upgrades",
      "Line-by-line personalized feedback on your texts",
    ],
  },
  {
    id: "speaking",
    num: "04",
    icon: Mic,
    title: "Speaking",
    desc: "Speak into the headset with confidence — practical frameworks for all 8 speaking tasks, recorded, reviewed and coached one-on-one.",
    topics: [
      "Frameworks for all 8 speaking task types",
      "Fluency, pace & pronunciation coaching",
      "Recorded mock responses reviewed individually",
      "Confidence drills with live correction",
    ],
  },
];

// 4-week, 8-class CELPIP-General Course Outline — course overview facts.
const outlineOverview = [
  { custom: "4 Weeks", label: "Duration — 8 classes total, 2 classes per week" },
  { custom: "90–120 min", label: "Suggested length of every live session" },
  { custom: "L·R·W·S", label: "Listening, Reading, Writing and Speaking" },
  { custom: "Week 4", label: "Mini-mock, full-length mock & test-day readiness" },
];

interface OutlineClass {
  num: string;
  title: string;
  parts: string[];
  focus: string;
  homework: string;
}

interface OutlineWeek {
  num: string;
  week: string;
  theme: string;
  chips: string[];
  classes: OutlineClass[];
}

// 4-week, 8-class CELPIP-General Course Outline — week-by-week syllabus.
const courseOutline: OutlineWeek[] = [
  {
    num: "01",
    week: "Week 1",
    theme: "Foundations & Receptive Basics",
    chips: ["2 Live Classes", "90–120 Minutes Each", "Listening · Reading · Writing"],
    classes: [
      {
        num: "Class 1",
        title: "Orientation & Listening (Parts 1–3)",
        parts: [
          "Part 1: Problem Solving",
          "Part 2: Daily Life Conversation",
          "Part 3: Information",
        ],
        focus: "Test interface (timers, spellcheck, word counter), CLB equivalencies, active note-taking with symbols & abbreviations, main ideas on a single listen",
        homework: "Complete baseline diagnostic test at home (Listening / Reading focus)",
      },
      {
        num: "Class 2",
        title: "Reading (Parts 1–2) & Writing Task 1",
        parts: [
          "Part 1: Correspondence",
          "Part 2: Apply a Diagram",
          "Writing Task 1: Email (27 min; 150–200 words)",
        ],
        focus: "Skimming for gist, scanning for keywords, tone control (formal / semi-formal / informal), bullet-point expansion, clear openings & closings",
        homework: "Write 1 timed formal email; complete 1 Reading Part 1–2 set",
      },
    ],
  },
  {
    num: "02",
    week: "Week 2",
    theme: "Advanced Receptive & Core Productive",
    chips: ["2 Live Classes", "90–120 Minutes Each", "Listening · Speaking · Reading · Writing"],
    classes: [
      {
        num: "Class 3",
        title: "Listening (Parts 4–6) & Speaking (Tasks 1–2)",
        parts: [
          "Part 4: News Item",
          "Part 5: Discussion (video)",
          "Part 6: Viewpoints",
          "Task 1: Giving Advice (30s prep / 90s speak)",
          "Task 2: Personal Experience (30s prep / 60s speak)",
        ],
        focus: "Identifying speaker tone, attitude, distractors and paraphrases; understanding the 4 Speaking scoring dimensions",
        homework: "Record audio for Speaking Tasks 1 & 2; self-check for fillers (\"um\", \"uh\") and pacing",
      },
      {
        num: "Class 4",
        title: "Reading (Parts 3–4) & Writing Task 2",
        parts: [
          "Part 3: Reading for Information",
          "Part 4: Reading for Viewpoints",
          "Writing Task 2: Survey Response (26 min; 150–200 words)",
        ],
        focus: "Matching statements to paragraphs, spotting author/reader opinions and inference; PEEL paragraph structure and transition words",
        homework: "Complete 1 timed Survey Response; complete 1 Reading Part 3–4 set",
      },
    ],
  },
  {
    num: "03",
    week: "Week 3",
    theme: "Complex Speaking & Accuracy",
    chips: ["2 Live Classes", "90–120 Minutes Each", "Speaking · Writing"],
    classes: [
      {
        num: "Class 5",
        title: "Speaking (Tasks 3–5)",
        parts: [
          "Task 3: Describing a Scene",
          "Task 4: Making Predictions",
          "Task 5: Comparing & Persuading",
        ],
        focus: "Prepositions of place, present continuous, speculation language (likely / might / appears to), 60s prep note frameworks, contrasting two options",
        homework: "Record 2 practice rounds of Task 5; submit Writing Task 1 + 2 set for grading",
      },
      {
        num: "Class 6",
        title: "Speaking (Tasks 6–8) & Writing Clinic",
        parts: [
          "Task 6: Difficult Situation",
          "Task 7: Expressing Opinions",
          "Task 8: Unusual Situation",
        ],
        focus: "Diplomatic, polite phrasing, a clear thesis with 2 developed reasons, spatial flow; fixing common errors (subject–verb agreement, comma splices, tone, word count)",
        homework: "Review personal error log; prepare for Week 4 Mock Exam",
      },
    ],
  },
  {
    num: "04",
    week: "Week 4",
    theme: "Endurance & Test-Day Readiness",
    chips: ["2 Live Classes", "90–120 Minutes Each", "All 4 Modules · Mock Exams"],
    classes: [
      {
        num: "Class 7",
        title: "Timed Mini-Mock & Error Analysis",
        parts: [
          "Listening (Parts 4–6)",
          "Reading (Parts 3–4)",
          "Writing (Task 1 or 2)",
          "Speaking (4 random tasks)",
        ],
        focus: "Real-time pacing under strict limits, debriefing timing bottlenecks, distractor traps and rubric alignment",
        homework: "Complete 1 full-length, uninterrupted mock exam under test-day conditions",
      },
      {
        num: "Class 8",
        title: "Mock Review & Final Polishing",
        parts: [
          "All 4 Modules",
        ],
        focus: "Analyzing mock results, fixing recurring personal errors, freeze-recovery strategies for Speaking, test-day logistics & ID prep",
        homework: "Rest protocol and light review before exam day",
      },
    ],
  },
];

interface InstructorCard {
  slug: string;
  name: string;
  role: string;
  avatar: string;
  tagline: string;
  badges: string[];
}

const instructors: InstructorCard[] = [
  {
    slug: "jasmine-rahman",
    name: "Jasmine Rahman",
    role: "Lead CELPIP Instructor",
    avatar: jasmineAvatar,
    tagline: "Equity-centered educator and language instructor with 20+ years across Canada, Saudi Arabia and Bangladesh — CELPIP-General specialist aligned to CLB scoring rubrics, post-secondary English professor and mentor to 300+ new teachers.",
    badges: [
      "CELPIP Certified Instructor",
      "M.Ed. — Athabasca University",
      "CELTA — University of Cambridge",
      "IELTS Marker & Invigilator",
      "20+ Years Teaching",
    ],
  },
  {
    slug: "tasmiah-tanjeen",
    name: "Tasmiah Tanjeen",
    role: "Speaking & Communication Coach",
    avatar: tasmiahAvatar,
    tagline: "Learning & development specialist who has coached 200+ internationally trained professionals in Canada — expert in spoken communication, mock interviews and personalized learner feedback.",
    badges: [
      "CELPIP Certified Instructor",
      "Certified Employment Strategist (CES)",
      "M. Development Studies",
      "M.Sc. Statistics — University of Dhaka",
      "200+ Learners Coached",
    ],
  },
];

const instructorSchedules = [
  {
    name: "Jasmine Rahman",
    role: "Lead CELPIP Instructor",
    avatar: jasmineAvatar,
    rows: [
      { day: "Saturday", hours: "9:00 AM – 11:00 AM & 11:00 AM – 1:00 PM" },
      { day: "Sunday", hours: "9:00 AM – 11:00 AM & 11:00 AM – 1:00 PM" },
      { day: "Monday – Friday", hours: "5:00 PM – 7:00 PM" },
    ],
  },
  {
    name: "Tasmiah Tanjeen",
    role: "Speaking & Communication Coach",
    avatar: tasmiahAvatar,
    rows: [
      { day: "Saturday", hours: "8:00 AM – 11:00 AM" },
      { day: "Sunday", hours: "8:00 AM – 11:00 AM" },
      { day: "Tuesday", hours: "7:00 PM – 10:00 PM" },
      { day: "Wednesday", hours: "6:00 PM – 10:00 PM" },
    ],
  },
];

export default function CelpipPage() {
  const [openModule, setOpenModule] = useState<string | null>("listening");

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>CELPIP Preparation Course Online | CELPIP Bangladesh by Route 2 Migrate</title>
        <meta
          name="description"
          content="Master CELPIP with 8 live online classes, personalized writing and speaking feedback, and 2 full-length mock tests. Learn why CELPIP beats IELTS, TOEFL and PTE for Canadian immigration — taught by university-level instructors."
        />
        <meta property="og:title" content="CELPIP Preparation Course Online | CELPIP Bangladesh" />
        <meta
          property="og:description"
          content="8 live online classes, complete 4-module preparation, personalized feedback, 2 full-length mock tests. Small interactive batches — join from anywhere."
        />
      </Helmet>

      <Navbar />

      <section className="pt-36 pb-20 bg-white" aria-label="CELPIP preparation header">
        <div className="max-w-4xl mx-auto px-2 sm:px-4 lg:px-6 text-center">
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={fadeUp}
              className="font-serif font-bold text-foreground mb-6 leading-tight"
            >
              <span
                className="block whitespace-nowrap"
                style={{
                  fontSize: "clamp(17px, 4.5vw, 56px)",
                  letterSpacing: "-0.04em",
                }}
              >
                Your Canadian Dream Deserves
              </span>

              <motion.span
                className="text-gradient block"
                style={{
                  fontSize: "clamp(24px, 5vw, 64px)",
                }}
                initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 1.4,
                  delay: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                the Right Preparation.
              </motion.span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto font-normal mb-8">
              CELPIP — Canada's own English test — prepared properly: 8 live online classes (16 hours), complete Listening–Reading–Writing–Speaking preparation, personalized feedback and 2 full-length mock tests, taught by experienced university-level instructors.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
              <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer" aria-label="Reserve your slot in the CELPIP prep course (opens in a new tab)" className={focusLight}>
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-11 font-semibold glow-primary-sm transition-all duration-300">
                  Reserve Your Slot <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </a>
              <a href="#prep-course" aria-label="Jump to course details" className={focusLight}>
                <Button variant="outline" className="rounded-full px-8 h-11 font-semibold border-gray-300 text-foreground hover:bg-gray-50">
                  Explore the Course
                </Button>
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-12 -mx-2 sm:-mx-4 lg:-mx-6">
              <ScrollingBadges badges={heroBadges} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative bg-[#800000] overflow-hidden" aria-label="Course key figures">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-24 right-1/5 w-80 h-80 bg-white/10 rounded-full blur-[90px]" />
          <div className="absolute -bottom-24 left-1/5 w-80 h-80 bg-black/15 rounded-full blur-[90px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 text-center">
            {heroStats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl sm:text-5xl font-serif font-bold text-white">
                  <AnimatedCounter target={s.val} suffix={s.suf} />
                </div>
                <div className="text-white/85 text-xs sm:text-sm mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-background relative overflow-hidden" aria-labelledby="what-is-celpip-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div variants={fadeUp}>
                <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">The Test</span>
                <h2 id="what-is-celpip-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
                  <TypeEffect text="What Is CELPIP?" />
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed mb-10">
                  <p>
                    CELPIP — the Canadian English Language Proficiency Index Program — is Canada's own English
                    proficiency test, developed by Paragon Testing Enterprises, a subsidiary of the University of
                    British Columbia. It is fully accepted by IRCC for permanent residence programs such as Express
                    Entry and the Provincial Nominee Programs, as well as for Canadian citizenship applications.
                  </p>
                  <p>
                    Unlike tests built for international academia, CELPIP measures how you use English in everyday
                    Canadian situations — at work, on the phone, in stores, with neighbours. That practical focus,
                    combined with a fully computer-based format, is exactly what our course trains you for.
                  </p>
                </div>

                <div className="relative bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
                  <Quote className="h-8 w-8 text-primary/40 mb-3" aria-hidden="true" />
                  <blockquote className="text-muted-foreground leading-relaxed italic">
                    "CELPIP isn't an academic exam — it's a test of the English you will actually live in Canada with. That is why we prepare you for real, everyday Canadian contexts, not textbook templates."
                  </blockquote>
                  <p className="text-primary text-sm mt-3 font-medium">— CELPIP Prep Team · Route 2 Migrate</p>
                </div>
              </motion.div>

              <motion.div variants={stagger} className="grid grid-cols-2 gap-4">
                {celpipFacts.map((s) => (
                  <motion.div key={s.l} variants={scaleUp} className="bg-white rounded-2xl p-5 border border-border hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 motion-reduce:transform-none">
                    <div className="text-2xl font-serif font-bold text-primary mb-1">{s.custom}</div>
                    <div className="text-muted-foreground text-xs leading-snug">{s.l}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </Section>
        </div>
      </section>

      <section className="py-28 bg-white relative overflow-hidden" aria-labelledby="why-celpip-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[100px]" />
          <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-secondary/6 rounded-full blur-[80px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div variants={fadeUp}>
                <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Why CELPIP</span>
                <h2 id="why-celpip-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
                  Why Test Takers<br />
                  <span className="text-gradient">Choose CELPIP.</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-5">Most of our students arrive after weighing IELTS, TOEFL or PTE. For a Canadian immigration journey, CELPIP's format works in your favour — less exam-day friction, more familiar English, faster answers.</p>
                <p className="text-muted-foreground leading-relaxed">Writing is typed instead of hand-written, and scores map directly onto the Canadian Language Benchmarks (CLB) — the exact scale IRCC uses to calculate your immigration points. No conversion guesswork.</p>
              </motion.div>
              <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyCelpip.map((v) => {
                  const Icon = v.icon;
                  return (
                    <motion.div key={v.title} variants={fadeUp} className="bg-background rounded-2xl p-6 border border-border hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-0.5 transition-all duration-300">
                      <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center mb-4">
                        <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif font-bold text-foreground mb-1.5">{v.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </Section>
        </div>
      </section>

      <section className="py-28 bg-background" aria-labelledby="comparison-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Head-to-Head
              </span>
              <h2 id="comparison-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-5 min-h-[1.2em] flex items-center justify-center">
                <TypeEffect text="How CELPIP Stacks Up" />
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Here is why test takers heading to Canada keep choosing CELPIP over IELTS, TOEFL and PTE —
                advantage by advantage, on the things that actually decide Canadian applications.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2"
              role="region"
              aria-label="Comparison of CELPIP with IELTS, TOEFL and PTE Core for Canadian immigration"
              tabIndex={0}
            >
              <table className="w-full min-w-[900px] border-collapse text-left">
                <caption className="sr-only">CELPIP compared with IELTS, TOEFL and PTE Core for Canadian immigration purposes</caption>
                <thead>
                  <tr className="bg-gradient-to-r from-[#3b0a0a] via-[#7f1d1d] to-[#3b0a0a] text-white border-b border-white/10">
                    <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#f0d9d9]">What Matters for Canada</th>
                    <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#ffc9c9]">CELPIP</th>
                    <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#f0d9d9]">IELTS</th>
                    <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#f0d9d9]">TOEFL</th>
                    <th scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#f0d9d9]">PTE Core</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={row.label} className={`transition-colors hover:bg-primary/[0.03] ${i !== comparisonRows.length - 1 ? "border-b border-border" : ""}`}>
                      <th scope="row" className="px-5 py-4 text-sm font-semibold text-foreground align-top">{row.label}</th>
                      <td className="px-5 py-4 text-sm font-medium text-foreground bg-primary/5 align-top">
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{row.celpip}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-muted-foreground align-top">{row.ielts}</td>
                      <td className="px-5 py-4 text-sm text-muted-foreground align-top">{row.toefl}</td>
                      <td className="px-5 py-4 text-sm text-muted-foreground align-top">{row.pte}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 bg-white border border-border rounded-2xl p-5 sm:p-6">
              <h3 className="font-serif font-bold text-foreground text-lg mb-4">The Bottom Line</h3>
              <div className="space-y-2.5">
                {comparisonNotes.map((note) => (
                  <div key={note} className="flex items-start gap-2.5">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <span className="text-sm text-muted-foreground font-normal">{note}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </Section>
        </div>
      </section>

      <section id="prep-course" className="py-28 bg-white" aria-labelledby="prep-course-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
              <motion.div variants={fadeUp} className="lg:col-span-2 relative">
                <div className="lg:sticky lg:top-32">
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl bg-background">
                    <img src={celpipServiceImg} alt="CELPIP Preparation Course — Route 2 Migrate" className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-5 relative rounded-2xl bg-gradient-to-br from-[#3b0a0a] via-[#7f1d1d] to-[#3b0a0a] border border-white/[0.08] shadow-2xl overflow-hidden">
                    <MaroonTexture />

                    <div className="relative px-6 pt-6 pb-5">
                      <h3 className="font-serif font-bold text-white text-2xl tracking-tight mb-2 leading-tight">
                        CELPIP Prep Program
                      </h3>
                      <div className="flex flex-nowrap items-center gap-2.5 mb-5">
                        <div className="w-1 h-4 bg-primary rounded-full shrink-0" aria-hidden="true" />
                        <p className="text-white/80 text-xs font-medium tracking-wide whitespace-nowrap">
                          Live Online · Small Batches · All 4 Skills
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {["8 Classes · 16 Hours", "2 Mock Tests", "Personalized Feedback"].map((b) => (
                          <span
                            key={b}
                            className="inline-flex items-center gap-1 text-[9px] font-medium text-white/70 bg-white/[0.04] border border-white/10 px-2 py-0.5 rounded-full whitespace-nowrap"
                          >
                            <span className="w-0.5 h-0.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mx-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />

                    <div className="relative px-6 py-5">
                      <a href="#schedule" aria-label="Jump to the class schedule" className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] hover:border-white/40 transition-all duration-300 px-4 py-3 text-sm text-white/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#3b0a0a]">
                        <CalendarDays className="h-4 w-4 text-white" aria-hidden="true" />
                        View Class Schedule
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="lg:col-span-3">
                <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Our Prep Course</span>
                <h2 id="prep-course-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
                  <TypeEffect text="CELPIP Bangladesh Online Prep Course" />
                </h2>

                <p className="text-lg text-foreground/80 font-medium leading-relaxed mb-8">
                  <CanadaFlag className="inline-block h-[0.9em] w-auto align-[-0.12em]" />{" "}
                  Your Canadian dream deserves the right preparation. Join our Online CELPIP Prep Course and prepare with practical strategies, expert guidance, and personalized feedback.
                </p>

                <div className="space-y-5 text-muted-foreground leading-relaxed mb-10">
                  <p>
                    The course is built around the official CELPIP-General format: eight live online classes totalling sixteen hours, covering Listening, Reading, Writing and Speaking end to end. Every session is interactive and taught in small batches — you practise out loud, get corrected in real time, and learn the practical strategies for each question type instead of memorizing templates.
                  </p>
                  <p>
                    Between classes, your written and spoken responses are reviewed individually with clear, personalized feedback on what to fix and how to reach the next level. The course closes with two full-length mock tests under real exam conditions — so when test day comes, it feels like practice day.
                  </p>
                </div>

                <div className="p-6 sm:p-8 bg-background border border-border rounded-2xl mb-8" aria-label="What you will get in this course">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center">
                      <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif font-bold text-foreground text-xl">What You Will Get</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {courseIncludes.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.title} className="group flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 motion-reduce:transform-none">
                            <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground text-sm sm:text-base leading-snug group-hover:text-primary transition-colors duration-300">{item.title}</h4>
                            <p className="text-muted-foreground text-sm leading-relaxed mt-0.5">{item.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-2xl mt-8 bg-gradient-to-br from-[#3b0a0a] via-[#7f1d1d] to-[#3b0a0a] shadow-xl">
                  <MaroonTexture />
                  <div className="relative p-6 sm:p-7">
                    <h3 className="font-serif font-bold text-white text-lg mb-2">Not sure the course fits your level?</h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-5 max-w-2xl">
                      Call or WhatsApp us for a free, honest assessment — we will map the CLB score your immigration
                      program needs and recommend the right starting point. No pressure, no over-promising.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer" aria-label="Enroll in the CELPIP prep course via the registration form (opens in a new tab)" className={focusDark}>
                        <Button className="bg-white hover:bg-white/90 text-[#800000] rounded-full px-8 h-11 font-semibold transition-all duration-300">
                          Enroll Now <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                        </Button>
                      </a>
                      <a href={PHONE_URL} aria-label="Call us for free course advice" className={focusDark}>
                        <Button className="rounded-full px-6 h-11 font-semibold border border-white/60 bg-transparent text-white hover:bg-white/10 transition-all duration-300">
                          <Phone className="mr-2 h-4 w-4 text-white" aria-hidden="true" />
                          {PHONE_DISPLAY}
                        </Button>
                      </a>
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us for free course advice (opens in a new tab)" className={focusDark}>
                        <Button className="rounded-full px-6 h-11 font-semibold border border-white/60 bg-transparent text-white hover:bg-white/10 transition-all duration-300">
                          <WhatsAppIcon className="mr-2 h-4 w-4 text-[#25D366]" />
                          WhatsApp Us
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Section>
        </div>
      </section>

      <section id="modules" className="py-28 bg-white border-t border-border relative overflow-hidden" aria-labelledby="modules-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-primary/6 rounded-full blur-[110px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                <Layers className="h-4 w-4" aria-hidden="true" />
                Course Modules
              </span>
              <h2 id="modules-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
                Four Modules.<br />
                <span className="text-gradient">Every Question Type.</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Eight live classes, organized into four focused skill modules — each one trains the exact skills
                CELPIP scores. Expand any module to see exactly what you will practise.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {courseModules.map((m) => {
                const Icon = m.icon;
                const isOpen = openModule === m.id;
                return (
                  <motion.div
                    key={m.id}
                    variants={scaleUp}
                    className="group relative bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-0 z-20 h-[3px] bg-gradient-to-r from-[#800000] via-[#b91c1c] to-[#800000] transition-all duration-500 ease-out ${isOpen ? "w-full" : "w-0 group-hover:w-1/3"}`}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute top-2 right-4 font-serif font-bold text-[64px] leading-none text-primary/[0.07]"
                    >
                      {m.num}
                    </span>
                    <h3 className="m-0 relative z-10">
                      <button
                        type="button"
                        id={`module-trigger-${m.id}`}
                        onClick={() => setOpenModule(isOpen ? null : m.id)}
                        aria-expanded={isOpen}
                        aria-controls={`module-panel-${m.id}`}
                        className="w-full text-left p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2 focus-visible:rounded-2xl"
                      >
                        <span className="flex items-start gap-4">
                          <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#800000] to-[#3b0a0a] shadow-md flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 motion-reduce:transform-none">
                            <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="flex flex-wrap items-center gap-2 mb-1.5">
                              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Module {m.num}</span>
                              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground bg-white border border-border px-2 py-0.5 rounded-full">
                                <Clock className="h-3 w-3 text-primary shrink-0" aria-hidden="true" />
                                2 Live Classes · 4 Hours
                              </span>
                            </span>
                            <span className="block font-serif font-bold text-foreground text-lg group-hover:text-primary transition-colors duration-300">
                              {m.title}
                            </span>
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 text-muted-foreground shrink-0 mt-2 transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-180 text-primary" : ""}`}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="block text-muted-foreground text-sm leading-relaxed mt-3">{m.desc}</span>
                      </button>
                    </h3>

                    <div
                      id={`module-panel-${m.id}`}
                      role="region"
                      aria-labelledby={`module-trigger-${m.id}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="relative z-10 overflow-hidden">
                        <div className="px-6 pb-6">
                          <ul className="rounded-xl bg-white border border-border/60 p-4 sm:p-5 space-y-3">
                            {m.topics.map((t) => (
                              <li key={t} className="flex items-start gap-2.5">
                                <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                                  <CheckCircle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                                </span>
                                <span className="text-sm text-muted-foreground leading-relaxed">{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div variants={fadeUp} className="text-center mt-10">
              <a href="#schedule" aria-label="Jump to the weekly class schedule" className={`inline-block ${focusLight}`}>
                <Button variant="outline" className="rounded-full px-8 h-11 font-semibold border-gray-300 text-foreground hover:bg-gray-50">
                  See the Weekly Class Schedule <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </a>
            </motion.div>
          </Section>
        </div>
      </section>

      <section id="outline" className="py-28 bg-white border-t border-border relative overflow-hidden" aria-labelledby="outline-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-primary/6 rounded-full blur-[110px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Course Outline
              </span>
              <h2 id="outline-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
                <TypeEffect text="4 Weeks. 8 Classes. Exam Ready." />
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Every class in our 4-week CELPIP-General curriculum is mapped in advance — training the
                computer-delivered format, CLB scoring rubrics, time management and high-scoring strategies across
                Listening, Reading, Writing and Speaking. See exactly what each class covers, the core strategies
                you will practise and the homework in between.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
              {outlineOverview.map((s) => (
                <motion.div key={s.label} variants={scaleUp} className="bg-background rounded-2xl p-5 border border-border hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 text-center">
                  <div className="text-2xl font-serif font-bold text-primary mb-1">{s.custom}</div>
                  <div className="text-muted-foreground text-xs leading-snug">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={stagger} className="space-y-6 max-w-5xl mx-auto">
              {courseOutline.map((week) => (
                <motion.div key={week.num} variants={fadeUp} className="relative bg-background rounded-3xl border border-border overflow-hidden hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute top-2 right-5 font-serif font-bold text-[64px] leading-none text-primary/[0.07]"
                  >
                    {week.num}
                  </span>

                  <div className="relative px-6 sm:px-8 pt-6 pb-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-2.5">
                      <span className="inline-flex items-center text-xs font-bold text-white bg-gradient-to-r from-[#800000] to-[#3b0a0a] px-4 py-1.5 rounded-full shadow-md">
                        {week.week}
                      </span>
                      <h3 className="font-serif font-bold text-foreground text-xl sm:text-2xl">{week.theme}</h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {week.chips.map((chip) => (
                        <span key={chip} className="inline-flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground bg-white border border-border px-2.5 py-1 rounded-full whitespace-nowrap">
                          <span className="w-1 h-1 rounded-full bg-primary shrink-0" aria-hidden="true" />
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mx-6 sm:mx-8 h-px bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden="true" />

                  <div className="px-6 sm:px-8 py-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    {week.classes.map((cls) => (
                      <div key={cls.num} className="bg-white rounded-2xl border border-border/60 p-5 sm:p-6 flex flex-col">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white bg-primary px-3 py-1 rounded-full">
                            {cls.num}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground bg-background border border-border px-2 py-0.5 rounded-full">
                            <Clock className="h-3 w-3 text-primary shrink-0" aria-hidden="true" />
                            90–120 min
                          </span>
                        </div>
                        <h4 className="font-serif font-bold text-foreground text-lg leading-snug mb-3">{cls.title}</h4>
                        <ul className="space-y-2 mb-4">
                          {cls.parts.map((part) => (
                            <li key={part} className="flex items-start gap-2.5">
                              <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                                <CheckCircle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                              </span>
                              <span className="text-sm text-muted-foreground leading-relaxed">{part}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-auto space-y-3">
                          <div className="rounded-xl bg-primary/[0.04] border border-primary/10 p-4">
                            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary mb-1.5">Core Strategies &amp; Focus</p>
                            <p className="text-sm text-muted-foreground leading-relaxed">{cls.focus}</p>
                          </div>
                          <div className="flex items-start gap-2.5 rounded-xl bg-background border border-border p-4">
                            <ClipboardList className="h-4 w-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-foreground/70 mb-1">Homework / Assignment</p>
                              <p className="text-sm text-muted-foreground leading-relaxed">{cls.homework}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="text-center mt-12">
              <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mx-auto mb-6">
                Homework between classes and personalized feedback on every graded task keep the momentum going
                between live sessions — by the end of Week 4 you will have trained every question type and sat a
                full-length mock under real test-day conditions.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer" aria-label="Reserve your slot in the CELPIP prep course (opens in a new tab)" className={focusLight}>
                  <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-11 font-semibold glow-primary-sm transition-all duration-300">
                    Reserve Your Slot <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Button>
                </a>
                <a href="#schedule" aria-label="Jump to the weekly class schedule" className={focusLight}>
                  <Button variant="outline" className="rounded-full px-8 h-11 font-semibold border-gray-300 text-foreground hover:bg-gray-50">
                    See the Weekly Class Schedule
                  </Button>
                </a>
              </div>
            </motion.div>
          </Section>
        </div>
      </section>

      <section id="instructors" className="py-24 bg-background" aria-labelledby="instructors-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Your Instructors</span>
              <h2 id="instructors-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
                <TypeEffect text="Meet the Instructors Behind Your CELPIP Success" />
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Open any profile to see the full portfolio — credentials, academic background, professional
                experience and English-teaching expertise. Instructors are shown with illustrated avatars for
                privacy.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {instructors.map((instructor) => (
                <motion.div key={instructor.slug} variants={fadeUp} className="h-full">
                  <div className="group h-full bg-white rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 flex flex-col">
                    <Link
                      href={`/celpip/instructor/${instructor.slug}`}
                      className="relative h-64 overflow-hidden shrink-0 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000]"
                      aria-label={`Open ${instructor.name}'s full profile page`}
                    >
                      <img
                        src={instructor.avatar}
                        alt={`Illustrated avatar of ${instructor.name}`}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" aria-hidden="true" />
                      <span className="absolute top-3 right-3 text-[10px] font-medium text-white bg-black/60 backdrop-blur-sm border border-white/20 px-2.5 py-1 rounded-full">
                        Illustrated Avatar
                      </span>
                    </Link>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-1.5">
                        <h3 className="font-serif font-bold text-foreground text-xl tracking-tight leading-snug">{instructor.name}</h3>
                        <span className="inline-flex shrink-0 items-center rounded-full bg-[#800000] px-3 py-1.5 text-[10px] font-bold text-white shadow-md">
                          CELPIP Certified Instructor
                        </span>
                      </div>
                      <p className="text-primary text-sm font-semibold mb-3">{instructor.role}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{instructor.tagline}</p>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {instructor.badges.map((badge) => (
                          <span key={badge} className="text-[10px] font-medium text-primary border border-primary/20 bg-primary/5 px-2.5 py-1 rounded-full whitespace-nowrap">
                            {badge}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/celpip/instructor/${instructor.slug}`}
                        aria-label={`Open ${instructor.name}'s full profile page`}
                        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000]"
                      >
                        <Button className="w-full rounded-full h-10 font-semibold bg-primary hover:bg-primary/90 text-white transition-all duration-300">
                          View Full Profile <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Section>
        </div>
      </section>

      <section id="schedule" className="py-28 bg-white" aria-labelledby="schedule-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Class Schedule
              </span>
              <h2 id="schedule-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
                <TypeEffect text="Find a Batch That Fits Your Week" />
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                All prep classes are taught live online. Each instructor's current teaching availability is listed
                below — every time is shown in Eastern Time (ET), Toronto, so convert to your local time zone when
                booking.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {instructorSchedules.map((schedule) => (
                <motion.div key={schedule.name} variants={fadeUp} className="bg-background border border-border rounded-3xl p-6 sm:p-7 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={schedule.avatar}
                      alt={`Illustrated avatar of ${schedule.name}`}
                      className="h-14 w-14 rounded-full object-cover border-2 border-primary/20 shrink-0"
                      loading="lazy"
                    />
                    <div className="min-w-0">
                      <h3 className="font-serif font-bold text-foreground text-lg tracking-tight">{schedule.name}</h3>
                      <p className="text-primary text-sm font-semibold">{schedule.role}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground bg-white border border-border px-3 py-1.5 rounded-full">
                      <Clock className="h-3 w-3 text-primary shrink-0" aria-hidden="true" />
                      Eastern Time (EST) — Toronto
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground bg-white border border-border px-3 py-1.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      Live Online
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {schedule.rows.map((row) => (
                      <div key={row.day} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 rounded-xl bg-primary/[0.04] border border-primary/10 px-4 py-3 transition-colors duration-300 hover:bg-primary/[0.08] hover:border-primary/20">
                        <span className="text-sm font-semibold text-foreground">{row.day}</span>
                        <span className="text-sm font-serif font-bold text-primary text-left sm:text-right">{row.hours}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10">
              <div className="relative overflow-hidden max-w-3xl mx-auto rounded-2xl shadow-xl bg-gradient-to-br from-[#3b0a0a] via-[#7f1d1d] to-[#3b0a0a]">
                <MaroonTexture />
                <div className="relative p-5 sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <div className="hidden sm:flex w-11 h-11 rounded-xl bg-white/[0.07] border border-white/10 items-center justify-center shrink-0">
                      <CalendarDays className="h-5 w-5 text-white" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-white whitespace-nowrap" style={{ fontSize: "clamp(11.5px, 3.5vw, 18px)" }}>
                        Slots are booked first-come, first-served.
                      </p>
                      <p className="text-white/70 text-[11px] sm:text-sm leading-relaxed mt-1.5">
                        Need a different time? Reach the Route 2 Migrate team — we will try to fit you into the right batch.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-4 sm:mt-5 sm:pl-[58px]">
                    <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer" aria-label="Reserve your class slot via the registration form (opens in a new tab)" className={focusDark}>
                      <Button className="bg-white hover:bg-white/90 text-[#800000] rounded-full px-6 h-10 font-semibold transition-all duration-300">
                        Reserve Your Slot <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                      </Button>
                    </a>
                    <a href={PHONE_URL} aria-label="Call us to find the right class batch" className={focusDark}>
                      <Button className="rounded-full px-5 h-10 font-semibold border border-white/60 bg-transparent text-white hover:bg-white/10 transition-all duration-300">
                        <Phone className="mr-2 h-4 w-4 text-white" aria-hidden="true" />
                        {PHONE_DISPLAY}
                      </Button>
                    </a>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us to find the right class batch (opens in a new tab)" className={focusDark}>
                      <Button className="rounded-full px-5 h-10 font-semibold border border-white/60 bg-transparent text-white hover:bg-white/10 transition-all duration-300">
                        <WhatsAppIcon className="mr-2 h-4 w-4 text-[#25D366]" />
                        WhatsApp Us
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </Section>
        </div>
      </section>

      <section className="py-24 bg-background" aria-labelledby="partner-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Official Recognition
              </span>
              <h2 id="partner-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
                <TypeEffect text="Don't Take Our Word for It" />
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Transparency matters in immigration. CELPIP (Paragon Testing Enterprises) maintains an official
                directory of agents and preparation partners — check Route 2 Migrate's status yourself on the
                official CELPIP website before you book with anyone.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <motion.a
                variants={scaleUp}
                href={CELPIP_AGENT_DIRECTORY}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col items-center justify-center rounded-2xl bg-white border border-border hover:border-primary/40 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-1 cursor-pointer h-36 sm:h-44 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2"
                title="Verify Route 2 Migrate on the official CELPIP website"
                aria-label="Open the official CELPIP agent directory (opens in a new tab)"
              >
                <img src={celpipLogo} alt="CELPIP — Paragon Testing Enterprises" className="h-12 sm:h-14 w-auto object-contain max-w-full mx-auto" loading="lazy" />
                <span className="text-xs text-muted-foreground mt-2.5">CELPIP · Official Website</span>
              </motion.a>
              <motion.a
                variants={scaleUp}
                href={CELPIP_AGENT_DIRECTORY}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col items-center justify-center rounded-2xl bg-white border border-border hover:border-primary/40 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-1 cursor-pointer h-36 sm:h-44 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800000] focus-visible:ring-offset-2"
                title="CELPIP Network membership badge"
                aria-label="Open the official CELPIP agent directory (opens in a new tab)"
              >
                <img src={celpipNetworkBadge} alt="CELPIP Network Badge" className="h-20 sm:h-24 w-auto object-contain max-w-full mx-auto" loading="lazy" />
                <span className="text-xs text-muted-foreground mt-2.5">CELPIP Network Badge</span>
              </motion.a>
            </motion.div>

            <motion.div variants={fadeUp} className="text-center mt-10">
              <a
                href={CELPIP_AGENT_DIRECTORY}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open the official CELPIP agent directory to verify Route 2 Migrate's status (opens in a new tab)"
                className={focusLight}
              >
                <Button variant="outline" className="rounded-full px-8 h-11 font-semibold border-gray-300 text-foreground hover:bg-gray-50">
                  Open Official Directory <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </a>
            </motion.div>
          </Section>
        </div>
      </section>

      <section
        className="relative py-24 bg-gradient-to-br from-[#3b0a0a] via-[#7f1d1d] to-[#3b0a0a] overflow-hidden"
        aria-label="CELPIP course call to action"
      >
        <MaroonTexture />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Section>
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/70 uppercase tracking-[0.2em] mb-5">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Your Next Step
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                Need More Information<br />
                <span className="text-white">Before Enrolling?</span>
              </h2>
              <p className="text-white/70 text-lg leading-relaxed max-w-xl mx-auto mb-5">
                Ready to start your CELPIP journey? Seats in every batch are limited and filled first-come,
                first-served — reserve your slot below, or contact us first and we will help you choose the right
                batch with a free, honest assessment.
              </p>
              <p className="text-white/70 text-sm leading-relaxed max-w-xl mx-auto mb-10">
                <strong className="text-white">Remember:</strong> a strong language score is the single fastest
                way to raise your Express Entry points — start with the right preparation and move forward with
                confidence.
              </p>

              <div className="flex flex-wrap gap-3 justify-center items-center">
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enroll in the CELPIP prep course via the registration form (opens in a new tab)"
                  className={focusDark}
                >
                  <Button size="lg" className="bg-white hover:bg-white/90 text-[#800000] rounded-full px-10 h-14 text-base font-semibold hover:scale-105 transition-all duration-300">
                    Enroll Now <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                  </Button>
                </a>
                <a href={PHONE_URL} aria-label="Call the Route 2 Migrate team before enrolling" className={focusDark}>
                  <Button size="lg" className="rounded-full px-7 h-14 text-base font-semibold border border-white/60 bg-transparent text-white hover:bg-white/10 transition-all duration-300">
                    <Phone className="mr-2 h-5 w-5 text-white" aria-hidden="true" />
                    {PHONE_DISPLAY}
                  </Button>
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp the Route 2 Migrate team before enrolling (opens in a new tab)" className={focusDark}>
                  <Button size="lg" className="rounded-full px-7 h-14 text-base font-semibold border border-white/60 bg-transparent text-white hover:bg-white/10 transition-all duration-300">
                    <WhatsAppIcon className="mr-2 h-5 w-5 text-[#25D366]" />
                    WhatsApp Us
                  </Button>
                </a>
              </div>

            </motion.div>
          </Section>
        </div>
      </section>

      <Footer />
    </div>
    </MotionConfig>
  );
}
