// artifacts/route2migrate/src/pages/blogging/CelpipInstructor.tsx

import { useEffect, useRef, type ReactNode } from "react";
import { Link, useParams } from "wouter";
import { motion, useInView, type Variants } from "framer-motion";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft, ArrowRight, BadgeCheck, Briefcase, CalendarDays, CheckCircle,
  Clock, GraduationCap, Mic, Monitor, Phone, ShieldCheck, Sparkles, Target,
  Users, type LucideIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import jasmineAvatar from "@/assets/Jasmine_Rahman_Avatar.png";
import tasmiahAvatar from "@/assets/Tasmiah Tanjeen.png";

const REGISTRATION_URL = "https://forms.gle/7wFudh4kSAGbp3Vm9";
const PHONE_DISPLAY = "+880 1896-060702";
const PHONE_URL = "tel:+8801896060702";
const WHATSAPP_URL = "https://wa.me/8801896060702";

const easeOut = { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const };
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: easeOut },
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

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

function ScrollingBadges({ badges }: { badges: string[] }) {
  const doubled = [...badges, ...badges];
  return (
    <div className="group relative w-full max-w-3xl mx-auto">
      <style>{`
        @keyframes r2mPillScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .r2m-pill-track {
            animation: none !important;
            flex-wrap: wrap;
            justify-content: center;
            width: 100%;
          }
        }
      `}</style>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent" aria-hidden="true" />
      <div className="overflow-hidden py-1">
        <div
          className="r2m-pill-track flex w-max items-center gap-2 sm:gap-3 group-hover:[animation-play-state:paused]"
          style={{ animation: "r2mPillScroll 22s linear infinite" }}
        >
          {doubled.map((badge, i) => (
            <span
              key={`${badge}-${i}`}
              aria-hidden={i >= badges.length ? true : undefined}
              className="shrink-0 whitespace-nowrap text-[11px] sm:text-xs font-semibold text-primary border border-primary/25 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/5"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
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

interface StatItem {
  val?: number;
  suffix?: string;
  custom?: string;
  label: string;
}

interface HighlightCard {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface ExperienceItem {
  year: string;
  title: string;
  org: string;
  desc: string;
}

interface EducationItem {
  degree: string;
  school: string;
  year?: string;
  note?: string;
}

interface InstructorPortfolio {
  slug: string;
  name: string;
  role: string;
  avatar: string;
  tagline: string;
  badges: string[];
  stats: StatItem[];
  spotlight: HighlightCard[];
  profile: string[];
  strengthsTitle: string;
  strengths: string[];
  eltEyebrow: string;
  eltTitle: string;
  eltIntro: string;
  eltHighlights: HighlightCard[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: string[];
  skills: string[];
  schedule: { day: string; hours: string }[];
  ctaTitle: string;
  ctaText: string;
}

const instructorPortfolio: InstructorPortfolio[] = [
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
    stats: [
      { val: 20, suffix: "+", label: "Years Teaching English" },
      { val: 300, suffix: "+", label: "New Teachers Trained & Mentored" },
      { val: 3, label: "Teaching Credentials — CELTA · CIDTT · CELPIP" },
      { custom: "M.Ed", label: "Dual-Focus Master's — Educational Studies & Writing and New Media" },
    ],
    spotlight: [
      {
        icon: Mic,
        title: "English Teaching Skills",
        desc: "Curriculum design, scaffolded instruction, differentiated learning and Universal Design for Learning (UDL) across K–12, adult ESL/EAP and post-secondary classrooms — in person and on digital platforms.",
      },
      {
        icon: BadgeCheck,
        title: "Certifications",
        desc: "CELPIP Instructor Training Level 1 (Paragon Testing Enterprises, 2026), CELTA from the University of Cambridge (Stanton School of English, 2006) and the Cambridge International Diploma for Teachers & Trainers (CIDTT, 2007).",
      },
      {
        icon: Briefcase,
        title: "Teaching Experience",
        desc: "20+ years across Canada, Saudi Arabia and Bangladesh — CELPIP Instructor at RMoheimen Immigration Services, Professor at Centennial College, Toronto, and ELL instructor & teacher trainer at King Abdul Aziz University.",
      },
    ],
    profile: [
      "Jasmine Rahman is a dedicated, equity-centered educator and language instructor with more than two decades of international and Canadian teaching experience spanning K–12 classrooms, adult ESL/EAP, post-secondary English and standardized language test preparation. She holds a Master of Education / Master of Arts in Interdisciplinary Studies from Athabasca University (Canada), with a dual focus on Educational Studies and Writing & New Media — graduated in May 2026 with a 90% overall average — in addition to Master's and Bachelor's degrees in English Literature.",
      "Her practice is built on curriculum design, scaffolded instruction, assessment and evaluation, and Universal Design for Learning (UDL) across diverse multilingual classrooms and digital platforms. She has designed customized practice worksheets, timing frameworks and high-scoring templates aligned to CLB scoring rubrics, facilitated interactive mock exam simulations and error-analysis workshops, and trained and mentored 300 new teachers in classroom management, lesson scaffolding and assessment strategies.",
      "For CELPIP candidates this matters: Jasmine currently delivers structured, online CELPIP-General preparation covering all four test modules — Listening, Reading, Writing and Speaking — with targeted, actionable feedback on emails, survey responses and recorded speaking tasks to improve coherence, vocabulary and task fulfillment. Her background as an IELTS Marker and Invigilator at Centennial College gives her firsthand insight into how standardized language assessments are scored and administered.",
    ],
    strengthsTitle: "Why You'll Learn Fast With Jasmine",
    strengths: [
      "20+ years of teaching across K–12, adult ESL/EAP, post-secondary English and standardized test preparation",
      "Teaches all four CELPIP-General modules with worksheets, timing frameworks and high-scoring templates aligned to CLB scoring rubrics",
      "Targeted, actionable feedback on emails, survey responses and recorded speaking tasks — coherence, vocabulary and task fulfillment",
      "Cambridge-trained (CELTA & CIDTT) in scaffolded instruction, differentiated learning and Universal Design for Learning (UDL)",
      "IELTS Marker & Invigilator — firsthand familiarity with how standardized language assessments are scored and administered",
    ],
    eltEyebrow: "English Language Teaching",
    eltTitle: "A Career Built on Teaching English",
    eltIntro: "English language teaching is not a side skill on Jasmine's CV — it is the career itself. More than two decades of classrooms, workshops and one-to-one tutoring across Canada, Saudi Arabia and Bangladesh, from K–12 and adult ESL/EAP to post-secondary English — all focused on the same thing: taking learners to the next level of real, usable English.",
    eltHighlights: [
      {
        icon: GraduationCap,
        title: "University-Level Professor",
        desc: "Taught post-secondary communications and English courses at Centennial College, Toronto (COMM 140/141, 160/161, 170/171 and ENGL 700, Fall 2022 – Winter 2025) — alongside ELL/EAP workshops, 1:1 tutoring and placement advising for Student Success.",
      },
      {
        icon: BadgeCheck,
        title: "CELPIP-Certified · Cambridge-Trained",
        desc: "Officially certified to prepare test takers — CELPIP Instructor Training Level 1 (Paragon Testing Enterprises, 2026) — on top of CELTA from the University of Cambridge (Stanton School of English, London, 2006) and the CIDTT (2007).",
      },
      {
        icon: Users,
        title: "Mentor of 300 New Teachers",
        desc: "At King Abdul Aziz University, Jeddah, delivered intensive ELL instruction and trained and mentored 300 new teachers in classroom management, lesson scaffolding and assessment — honoured with the Outstanding Teacher Award and Outstanding Teacher Training Resource Person recognition.",
      },
      {
        icon: ShieldCheck,
        title: "High-Stakes Test Insider",
        desc: "Served as an IELTS Marker and Invigilator at Centennial College — firsthand familiarity with how standardized language assessments are administered, timed and scored.",
      },
    ],
    experience: [
      {
        year: "2026 – Present",
        title: "CELPIP Instructor (Online)",
        org: "RMoheimen Immigration Services, Toronto (Remote)",
        desc: "Delivers structured, online CELPIP-General preparation covering all four test modules — Listening, Reading, Writing and Speaking. Designs customized practice worksheets, timing frameworks and high-scoring templates tailored to CLB scoring rubrics, and facilitates interactive mock exam simulations and error-analysis workshops to build learner confidence and test-day readiness.",
      },
      {
        year: "2011 – 2025",
        title: "Professor, English Department · 1:1 Tutor · Placement Adviser · IELTS Marker & Invigilator",
        org: "Centennial College, Toronto",
        desc: "Taught post-secondary communications and English courses (Fall 2022 – Winter 2025), including COMM 140/141, COMM 160/161, COMM 170/171 and ENGL 700. Facilitated ELL/EAP workshops and delivered 1:1 English tutoring focused on academic writing, reading comprehension and grammar accuracy; served as Placement Adviser for Student Success; evaluated and invigilated standardized language assessments as an IELTS Marker and Invigilator.",
      },
      {
        year: "2017 – 2019",
        title: "English Language Learning Instructor & Teacher Trainer",
        org: "King Abdul Aziz University, Jeddah, Saudi Arabia",
        desc: "Delivered intensive English language instruction to ELL classes of up to 45 learners using communicative, student-centered methodologies. Trained and mentored 300 new teachers in effective classroom management, lesson scaffolding and assessment strategies — honoured with the Outstanding Teacher Award and Outstanding Teacher Training Resource Person recognition.",
      },
      {
        year: "2002 – 2004",
        title: "English Lecturer",
        org: "Asian University of Bangladesh, Dhaka",
        desc: "Taught undergraduate English language and literature courses.",
      },
    ],
    education: [
      {
        degree: "M.Ed. / M.A. Interdisciplinary Studies (MAIS) — Educational Studies & Writing and New Media (dual focus)",
        school: "Athabasca University, Alberta, Canada (Online)",
        note: "Graduated May 2026 · Overall Average: 90%",
      },
      {
        degree: "Master of Arts in English Literature",
        school: "National University, Bangladesh",
        note: "Evaluated by the International Credential Assessment Service of Canada (ICAS)",
      },
      {
        degree: "Bachelor of Arts in English Literature",
        school: "National University, Bangladesh",
      },
    ],
    certifications: [
      "CELPIP Instructor Training Level 1 — Paragon Testing Enterprises (2026)",
      "CELTA — Certificate in Teaching English to Speakers of Other Languages · University of Cambridge, Stanton School of English, London, UK (2006)",
      "CIDTT (K–12) — Cambridge International Diploma for Teachers and Trainers · University of Cambridge (2007)",
      "TESL 204 — Assessment and Evaluation · Centennial College Continuing Education (Grade A, 2016)",
      "TESL 202 — Language and Culture · Centennial College Continuing Education (Grade A, 2016)",
      "Teaching Adults with Learning Disabilities · Centennial College (Grade A+, 2015)",
      "BOLT Certificate — Teaching Online Through the Lens of a Learner · Centennial College (2015)",
    ],
    skills: [
      "CELPIP-General — Listening · Reading · Writing · Speaking",
      "IELTS Preparation & Test Instruction",
      "CLB Rubric Alignment & Diagnostic Assessment",
      "Mock Exam Facilitation & Error-Analysis Workshops",
      "Curriculum Design & Lesson Planning",
      "Scaffolded & Differentiated Instruction",
      "Universal Design for Learning (UDL)",
      "Adult & Youth ESL/EAP Instruction",
      "1:1 Tutoring, Academic Advising & Placement Assessment",
      "Educational Technology — Google Classroom · MS Teams · Zoom",
    ],
    schedule: [
      { day: "Saturday", hours: "9:00 AM – 11:00 AM & 11:00 AM – 1:00 PM" },
      { day: "Sunday", hours: "9:00 AM – 11:00 AM & 11:00 AM – 1:00 PM" },
      { day: "Monday – Friday", hours: "5:00 PM – 7:00 PM" },
    ],
    ctaTitle: "Learn CELPIP From a CELPIP-Certified Professor",
    ctaText: "Jasmine teaches the live online batches below — small, interactive classes with personalized writing and speaking feedback. Reserve your slot, or reach out if you need help choosing the right batch.",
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
      "Masters in Development Studies",
      "M.Sc. Statistics — University of Dhaka",
      "200+ Learners Coached",
    ],
    stats: [
      { val: 200, suffix: "+", label: "Professionals Coached" },
      { val: 60, suffix: "+", label: "Mock Interviews Conducted" },
      { val: 7, suffix: "+", label: "Workshops & Seminars Delivered" },
      { val: 3, suffix: "+", label: "Years Coaching Adult Learners" },
    ],
    spotlight: [
      {
        icon: Mic,
        title: "English & Communication Coaching",
        desc: "Spoken-communication coaching, mock interviews, presentation skills and professional writing development — rubric-based feedback on exactly the skills CELPIP Speaking and Writing assessment.",
      },
      {
        icon: BadgeCheck,
        title: "Certifications",
        desc: "CELPIP Certified Instructor, Certified Employment Strategist (CES — Career Professionals Canada, 2025) and OCASI employment-support training.",
      },
      {
        icon: Briefcase,
        title: "Coaching Experience",
        desc: "200+ internationally trained professionals coached at ACCES Employment, Toronto — 60+ one-on-one mock interviews, 7+ workshops and 55+ University of Toronto assignments evaluated.",
      },
    ],
    profile: [
      "Tasmiah Tanjeen is a learning and development professional with 3+ years of experience facilitating learning, delivering educational workshops, and coaching diverse adult learners in virtual and in-person environments. She holds a Master of Development Studies and a Master of Science in Statistics, Biostatistics & Informatics — giving her instruction a rare analytical, data-informed structure.",
      "At ACCES Employment in Toronto, she designs and delivers training for internationally trained professionals — covering communication, professional writing, interview preparation and networking — and has conducted 60+ individualized mock interviews with constructive, rubric-based feedback. Her approach is engaging, inclusive and structured, adapting to each learner's background and needs.",
      "For CELPIP candidates this matters: Tasmiah coaches the exact skills the Speaking and Writing tasks assess — clear, structured spoken responses and professional written English — with the same rubric-based feedback she uses with 200+ professionals.",
    ],
    strengthsTitle: "Why You'll Improve Fast With Tasmiah",
    strengths: [
      "Coaches the exact skills CELPIP Speaking tests: clear, structured spoken responses under time pressure",
      "Rubric-based, individualized feedback — the same approach she used on 60+ mock interviews",
      "Analytical, data-informed teaching structure shaped by her M.Sc. in Statistics",
      "Adapts instruction to every learner's background, level and learning needs",
      "Has evaluated 55+ students' professional writing — she knows what strong written communication looks like",
    ],
    eltEyebrow: "English & Communication Coaching",
    eltTitle: "A Coach for the Skills CELPIP Tests",
    eltIntro: "Tasmiah's expertise sits exactly where the CELPIP Speaking and Writing tasks live: clear spoken responses, structured professional writing and confident communication under pressure — coached one-on-one, with rubric-based feedback, for hundreds of adult learners.",
    eltHighlights: [
      {
        icon: Users,
        title: "200+ Professionals Coached",
        desc: "Facilitates group learning sessions and workshops for internationally trained professionals at ACCES Employment, Toronto — covering communication, professional writing, networking and career development.",
      },
      {
        icon: Mic,
        title: "60+ Mock Interviews",
        desc: "Individualized, rubric-based coaching on verbal communication, presentation and professional responses — the same skills the CELPIP speaking tasks assess.",
      },
      {
        icon: Target,
        title: "Certified Employment Strategist",
        desc: "CES-certified (Career Professionals Canada, 2025) — coaches resumes, cover letters, LinkedIn profiles and interview preparation in clear, professional English.",
      },
      {
        icon: Monitor,
        title: "Virtual & In-Person Facilitator",
        desc: "7+ workshops, seminars and speed-mentoring sessions delivered over Zoom and Brazen and in person — adapting every session to the learners in the room.",
      },
    ],
    experience: [
      {
        year: "2024 – Present",
        title: "Employer Liaison — Engineering Connections Program",
        org: "ACCES Employment, Toronto",
        desc: "Facilitates group learning sessions and professional development workshops for 200+ internationally trained professionals; contributed to the design and launch of the first Building Information Modelling (BIM) pilot training program; tracks learner outcomes in Salesforce.",
      },
      {
        year: "Oct – Nov 2025",
        title: "Grading Assistant — Arts & Science Internship Program (ASIP)",
        org: "University of Toronto",
        desc: "Evaluated professional development assignments for 55+ students — resumes, cover letters and career exercises — using assessment rubrics, and entered grades in the Quercus LMS.",
      },
      {
        year: "2023 – 2024",
        title: "Researcher",
        org: "Toronto Metropolitan University",
        desc: "Conducted academic literature reviews, designed Qualtrics survey instruments, and ran interviews and qualitative analysis for multidisciplinary research.",
      },
      {
        year: "2023",
        title: "iOS Advisor",
        org: "Teleperformance Canada",
        desc: "Delivered customer-focused technical support to 50+ clients daily — explaining complex concepts in clear, accessible language, with strong verbal communication and active listening.",
      },
      {
        year: "2020 – 2023",
        title: "Expert — Evidence & Analytics",
        org: "iDE Global, Bangladesh",
        desc: "Built instructional and reporting resources for data-driven decision-making; designed Google Sheets databases and Data Studio dashboards generating approximately $36,000 in annual organizational savings.",
      },
      {
        year: "2017 – 2020",
        title: "Monitoring, Evaluation, Research & Learning Assistant",
        org: "Chemonics International Inc., Bangladesh",
        desc: "Coordinated performance data across 60+ indicators; developed case studies and learning materials under USAID's Collaborative, Learning and Adapting framework; supervised quality assurance across 300+ primary healthcare clinics.",
      },
      {
        year: "2014 – 2017",
        title: "Research Analyst",
        org: "The Population Council, Bangladesh",
        desc: "Co-authored qualitative research on adolescent-friendly health services; organized 3+ research dissemination events; contributed to community initiatives on adolescent development.",
      },
    ],
    education: [
      {
        degree: "Master of Development Studies",
        school: "East West University",
        year: "2018",
      },
      {
        degree: "M.Sc. — Statistics, Biostatistics & Informatics",
        school: "University of Dhaka",
        year: "2014",
      },
      {
        degree: "B.Sc. — Statistics, Biostatistics & Informatics",
        school: "University of Dhaka",
        year: "2013",
      },
    ],
    certifications: [
      "CELPIP Certified Instructor — CELPIP Instructor Training Program",
      "Certified Employment Strategist (CES) — Career Professionals Canada (2025)",
      "Training for Employment Support Services — OCASI (2024)",
      "Developing a Comprehensive Approach to Job Development — Labour Market Solutions (2024)",
    ],
    skills: [
      "Adult Learning & Instructional Facilitation",
      "Group & One-on-One Coaching",
      "Learner Assessment & Constructive Feedback",
      "Communication & Presentation Skills",
      "Reading, Writing & Analytical Skills Development",
      "Mock Interviews & Interview Preparation",
      "Virtual Facilitation — Zoom · Brazen · Spark Hire",
      "Inclusive, Learner-Centred Instruction",
      "Learner Engagement & Progress Monitoring",
    ],
    schedule: [
      { day: "Saturday", hours: "8:00 AM – 11:00 AM" },
      { day: "Sunday", hours: "8:00 AM – 11:00 AM" },
      { day: "Tuesday", hours: "7:00 PM – 10:00 PM" },
      { day: "Wednesday", hours: "6:00 PM – 10:00 PM" },
    ],
    ctaTitle: "Train Your Speaking With a CELPIP-Certified Communication Coach",
    ctaText: "Tasmiah teaches the live online batches below — small, interactive classes with personalized feedback on your spoken and written responses. Reserve your slot, or reach out if you need help choosing the right batch.",
  },
];

export default function CelpipInstructorPage() {
  const params = useParams();
  const rawSlug = (params as { slug?: string | string[] } | undefined)?.slug;
  const slug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const instructor = instructorPortfolio.find((i) => i.slug === slug);

  if (!instructor) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <section className="pt-36 pb-24 bg-white text-center px-4" aria-label="Instructor profile not found">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Instructor Profile Not Found</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            The profile you are looking for does not exist or has moved. Head back to the CELPIP course page to
            meet both instructors.
          </p>
          <Link href="/celpip" aria-label="Back to the CELPIP course page">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-11 font-semibold">
              <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" /> Back to CELPIP Course
            </Button>
          </Link>
        </section>
        <Footer />
      </div>
    );
  }

  const firstName = instructor.name.split(" ")[0];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{instructor.name} — {instructor.role} | CELPIP Prep Course · Route 2 Migrate</title>
        <meta name="description" content={instructor.tagline} />
        <meta property="og:title" content={`${instructor.name} — ${instructor.role} | CELPIP Prep Course`} />
        <meta property="og:description" content={instructor.tagline} />
      </Helmet>

      <Navbar />

      <section className="pt-36 pb-20 bg-white" aria-label={`${instructor.name} instructor profile header`}>
        <div className="max-w-4xl mx-auto px-2 sm:px-4 lg:px-6 text-center">
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp} className="mb-8">
              <Link
                href="/celpip"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                aria-label="Back to the CELPIP course page"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to CELPIP Course
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="flex justify-center mb-6">
              <img
                src={instructor.avatar}
                alt={`Illustrated avatar of ${instructor.name}`}
                className="h-36 w-36 rounded-full object-cover object-top border-4 border-primary/20 shadow-xl"
              />
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-serif font-bold text-foreground mb-3 leading-tight"
              style={{ fontSize: "clamp(30px, 5vw, 52px)", letterSpacing: "-0.03em" }}
            >
              {instructor.name}
            </motion.h1>

            <motion.p variants={fadeUp} className="text-primary text-lg font-semibold mb-5">
              {instructor.role}
            </motion.p>

            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto font-normal mb-8">
              {instructor.tagline}
            </motion.p>

            <motion.div variants={fadeUp} className="mb-10">
              <ScrollingBadges badges={instructor.badges} />
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
              <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer" aria-label={`Reserve your slot in ${instructor.name}'s class`}>
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-11 font-semibold glow-primary-sm transition-all duration-300">
                  Reserve Your Slot <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </a>
              <a href={PHONE_URL} aria-label="Call us for more information">
                <Button variant="outline" className="rounded-full px-6 h-11 font-semibold border-gray-300 text-foreground hover:bg-gray-50">
                  <Phone className="mr-2 h-4 w-4 text-primary" aria-hidden="true" />
                  {PHONE_DISPLAY}
                </Button>
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us for more information">
                <Button variant="outline" className="rounded-full px-6 h-11 font-semibold border-gray-300 text-foreground hover:bg-gray-50">
                  <WhatsAppIcon className="mr-2 h-4 w-4 text-primary" />
                  WhatsApp
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative bg-[#800000] overflow-hidden" aria-label={`${instructor.name} key figures`}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-24 right-1/5 w-80 h-80 bg-white/10 rounded-full blur-[90px]" />
          <div className="absolute -bottom-24 left-1/5 w-80 h-80 bg-black/15 rounded-full blur-[90px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 text-center">
            {instructor.stats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl sm:text-5xl font-serif font-bold text-white">
                  {s.val !== undefined ? <AnimatedCounter target={s.val} suffix={s.suffix ?? ""} /> : s.custom}
                </div>
                <div className="text-white/85 text-xs sm:text-sm mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background relative overflow-hidden" aria-labelledby="spotlight-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                At a Glance
              </span>
              <h2 id="spotlight-heading" className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
                English Teaching, Certifications &amp; Experience
              </h2>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {instructor.spotlight.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.div key={s.title} variants={fadeUp} className="bg-white rounded-2xl p-6 border border-border hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                    <div className="w-11 h-11 rounded-xl bg-primary/8 flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif font-bold text-foreground text-lg mb-2">{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </Section>
        </div>
      </section>

      <section className="py-28 bg-white relative overflow-hidden" aria-labelledby="elt-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {instructor.eltEyebrow}
              </span>
              <h2 id="elt-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-5">
                {instructor.eltTitle}
              </h2>
              <p className="text-muted-foreground leading-relaxed">{instructor.eltIntro}</p>
            </motion.div>

            <div className="bg-gradient-to-br from-primary/[0.06] via-white to-white border border-primary/20 rounded-3xl p-6 sm:p-10">
              <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {instructor.eltHighlights.map((h) => {
                  const Icon = h.icon;
                  return (
                    <motion.div key={h.title} variants={fadeUp} className="bg-white rounded-2xl p-6 border border-border hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                      <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif font-bold text-foreground text-lg mb-2">{h.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{h.desc}</p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </Section>
        </div>
      </section>

      <section className="py-28 bg-background relative overflow-hidden" aria-labelledby="profile-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div variants={fadeUp}>
                <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Profile</span>
                <h2 id="profile-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
                  About Ms. {firstName}
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {instructor.profile.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="bg-white rounded-3xl border border-border shadow-sm p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif font-bold text-foreground text-xl">{instructor.strengthsTitle}</h3>
                </div>
                <div className="space-y-3">
                  {instructor.strengths.map((strength) => (
                    <div key={strength.slice(0, 32)} className="flex items-start gap-2.5">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="text-sm text-muted-foreground leading-relaxed">{strength}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </Section>
        </div>
      </section>

      <section className="py-28 bg-white" aria-labelledby="experience-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <div className="max-w-3xl">
              <motion.div variants={fadeUp} className="mb-10">
                <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-3 block">Track Record</span>
                <h2 id="experience-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground">
                  Professional Experience
                </h2>
              </motion.div>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" aria-hidden="true" />
                <div className="space-y-7">
                  {instructor.experience.map((m) => (
                    <motion.div key={`${m.year}-${m.title.slice(0, 24)}`} variants={fadeUp} className="relative flex gap-6">
                      <div className="shrink-0 w-8 flex flex-col items-center" aria-hidden="true">
                        <div className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/40 mt-1 relative z-10" />
                      </div>
                      <div className="pb-2">
                        <div className="inline-block text-xs font-bold text-white bg-primary px-3 py-1 rounded-full mb-2">{m.year}</div>
                        <h3 className="font-serif font-bold text-foreground">{m.title}</h3>
                        <p className="text-primary text-xs font-semibold mt-0.5 mb-1.5">{m.org}</p>
                        <p className="text-muted-foreground text-sm leading-relaxed">{m.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Section>
        </div>
      </section>

      <section className="py-28 bg-background" aria-labelledby="education-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Academic Background
              </span>
              <h2 id="education-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
                Education &amp; Certifications
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Verified academic credentials and professional certifications — full CV and references available
                on request.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
              <motion.div variants={stagger} className="space-y-4">
                {instructor.education.map((edu) => (
                  <motion.div key={edu.degree.slice(0, 32)} variants={fadeUp} className="bg-white border border-border rounded-2xl p-6 hover:border-primary/25 transition-colors">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      {edu.year && (
                        <span className="text-xs font-bold text-white bg-primary px-3 py-1 rounded-full">{edu.year}</span>
                      )}
                      <p className="text-xs font-semibold text-primary uppercase tracking-wide">{edu.school}</p>
                    </div>
                    <h3 className="font-serif font-bold text-foreground leading-snug">{edu.degree}</h3>
                    {edu.note && <p className="text-muted-foreground text-sm mt-2">{edu.note}</p>}
                  </motion.div>
                ))}
              </motion.div>

              <motion.div variants={fadeUp} className="bg-white border border-border rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center">
                    <BadgeCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif font-bold text-foreground text-xl">Certifications &amp; Professional Development</h3>
                </div>
                <div className="space-y-3">
                  {instructor.certifications.map((cert) => (
                    <div key={cert.slice(0, 32)} className="flex items-start gap-2.5">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="text-sm text-muted-foreground leading-relaxed">{cert}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </Section>
        </div>
      </section>

      <section className="py-24 bg-white" aria-labelledby="skills-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                <Target className="h-4 w-4" aria-hidden="true" />
                Expertise
              </span>
              <h2 id="skills-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
                Core Skills
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The teaching and coaching capabilities {firstName} brings into every live class.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {instructor.skills.map((skill) => (
                <motion.span
                  key={skill}
                  variants={fadeUp}
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground bg-background border border-border px-5 py-2.5 rounded-full hover:border-primary/30 hover:text-primary transition-colors cursor-default"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </Section>
        </div>
      </section>

      <section
        className="relative py-24 bg-gradient-to-br from-[#3b0a0a] via-[#7f1d1d] to-[#3b0a0a] overflow-hidden"
        aria-label={`${instructor.name} class schedule and call to action`}
      >
        <MaroonTexture />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/70 uppercase tracking-[0.2em] mb-4">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Live Class Schedule
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-5 leading-tight">{instructor.ctaTitle}</h2>
              <p className="text-white/70 leading-relaxed max-w-2xl mx-auto">{instructor.ctaText}</p>
            </motion.div>

            <motion.div variants={fadeUp} className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 sm:p-8 max-w-2xl mx-auto">
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/70 bg-white/[0.04] border border-white/10 px-3 py-1.5 rounded-full">
                  <Clock className="h-3 w-3 text-white shrink-0" aria-hidden="true" />
                  Eastern Time (EST) — Toronto
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/70 bg-white/[0.04] border border-white/10 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
                  Live Online
                </span>
              </div>
              <div className="space-y-2.5">
                {instructor.schedule.map((row) => (
                  <div key={row.day} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3">
                    <span className="text-sm font-semibold text-white">{row.day}</span>
                    <span className="text-sm font-serif font-bold text-white text-left sm:text-right">{row.hours}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="text-center mt-12">
              <div className="flex flex-wrap gap-3 justify-center items-center">
                <a href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer" aria-label={`Reserve your slot in ${instructor.name}'s class via the registration form`}>
                  <Button size="lg" className="bg-white hover:bg-white/90 text-[#800000] rounded-full px-10 h-14 text-base font-semibold hover:scale-105 transition-all duration-300">
                    Enroll Now <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                  </Button>
                </a>
                <a href={PHONE_URL} aria-label="Call the Route 2 Migrate team for more information">
                  <Button size="lg" className="rounded-full px-7 h-14 text-base font-semibold border border-white/60 bg-transparent text-white hover:bg-white/10 transition-all duration-300">
                    <Phone className="mr-2 h-5 w-5 text-white" aria-hidden="true" />
                    {PHONE_DISPLAY}
                  </Button>
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp the Route 2 Migrate team for more information">
                  <Button size="lg" className="rounded-full px-7 h-14 text-base font-semibold border border-white/60 bg-transparent text-white hover:bg-white/10 transition-all duration-300">
                    <WhatsAppIcon className="mr-2 h-5 w-5 text-[#25D366]" />
                    WhatsApp Us
                  </Button>
                </a>
              </div>
              <p className="text-white/40 text-xs mt-6 font-normal max-w-md mx-auto">
                Instructor contact details are not published — all enquiries go through the Route 2 Migrate team.
              </p>
            </motion.div>
          </Section>
        </div>
      </section>

      <Footer />
    </div>
  );
}
