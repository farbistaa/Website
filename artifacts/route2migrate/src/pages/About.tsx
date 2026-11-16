// artifacts/route2migrate/src/pages/About.tsx
import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, useInView, type Variants } from "framer-motion";
import {
  Award, CheckCircle, Shield, Users, Globe, Heart, ArrowRight,
  Star, Quote, Mail, GraduationCap, Briefcase, Building2, Scale, BadgeCheck,
  Phone, Linkedin, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import riffatPhoto from "@assets/Riffat.jpeg";
import zubairPhoto from "@assets/Adel.jfif";
import farabiPhoto from "@assets/Foyaj Ahmmad Farabi.png";
import juhayerPhoto from "@assets/SM Juhayer Alam.png";
import capicLogo from "@assets/capic-logo-trimmed.png";
import rcicLogo from "@assets/rcic-logo-trimmed.png";

// Fix TS error: cast ease array as const so it satisfies Easing type
const easeOut = { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const };
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: easeOut },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? "visible" : "hidden"} className={className}>
      {children}
    </motion.div>
  );
}

// Type-effect component for "What We Stand For"
function TypeEffect({ text, className = "" }: { text: string; className?: string }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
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
      if (i >= text.length) clearInterval(interval);
    }, 90);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <span ref={ref} className={className}>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-[3px] h-[0.9em] bg-primary ml-1 align-middle"
        aria-hidden="true"
      />
    </span>
  );
}

// Custom WhatsApp Icon Component
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

const values = [
  { icon: Shield, title: "Integrity", desc: "Honest assessments, always — even when the answer isn't what a client hopes to hear. Honesty is our foundation." },
  { icon: Award, title: "Excellence", desc: "Every application is reviewed multiple times. We hold ourselves to the highest standard of accuracy and professionalism." },
  { icon: Heart, title: "Compassion", desc: "Behind every file is a family with real dreams. We carry that responsibility with genuine care and dedication." },
  { icon: Users, title: "Community", desc: "We believe in a stronger, more diverse Canada. Every client we guide contributes to the fabric of this great nation." },
  { icon: Globe, title: "Accessibility", desc: "Quality immigration advice should be accessible to everyone, regardless of background, country, or financial status." },
  { icon: Scale, title: "Accountability", desc: "We own our results. Clients always know exactly where their application stands and what we're doing about it." },
];

const milestones = [
  { year: "2010–2015", event: "Served as Non-Immigrant Visa Fraud Analyst at the US Embassy, Dhaka — developing expert-level knowledge in visa adjudication, fraud detection, and consular decision-making." },
  { year: "2015–2017", event: "Earned a Master of Science in Finance (Finance & Accounting) from Durham University Business School, United Kingdom — one of the world's leading business schools." },
  { year: "2018–2020", event: "Returned to the US Embassy, Dhaka as Immigration Visa Assistant, then transitioned to Canada — joining EY Law and PwC Law as a US Immigration Law professional." },
  { year: "2021–2022", event: "Worked at Green and Spiegel LLP (Canada's top-ranked immigration law firm) and PwC Law. Completed a Graduate Diploma in Canadian Immigration Law at Anderson College." },
  { year: "Feb 2022", event: "Earned RCIC license (R710078) from the College of Immigration and Citizenship Consultants (CICC). Continued at Vialto Partners (formerly PwC Law) — handling complex US & Canadian immigration files." },
  { year: "Sep 2024", event: "Founded RMohaimen Immigration Services (Route 2 Migrate) — bringing 10+ years of combined US & Canadian immigration expertise directly to individuals and families worldwide." },
];

const expertise = [
  { icon: GraduationCap, label: "Education", items: ["Master's Degree — Durham University, United Kingdom", "Graduate Diploma in Canadian Immigration Law (Canada)", "Specialized training in US consular visa adjudication"] },
  { icon: Briefcase, label: "Experience", items: ["6 Years — US Consulate, Dhaka (Immigration & Non-Immigration)", "3+ Years — Multinational Immigration Law Firms, Canada", "10+ Combined Years — US & Canadian Immigration Practice"] },
  { icon: BadgeCheck, label: "Credentials", items: ["RCIC License R710078 — CICC Member (in good standing)", "CAPIC Member — Canadian Association of Professional Immigration Consultants", "Authorized Representative Before IRCC, Canada"] },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO */}
      <section className="pt-36 pb-20 bg-white" aria-label="About page header">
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
    Hassle Free Canada's Immigration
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
    When Expert is on Your Side.
  </motion.span>
</motion.h1>

            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto font-normal mb-8">
              Route 2 Migrate is led by RCIC Riffat H. Mohaimen — a regulated consultant who has worked on both sides of the immigration process, bringing 10+ years of combined US and Canadian immigration expertise to every client.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-10 justify-center">
              {["RCIC License R710078", "CICC Member", "CAPIC Member"].map((badge) => (
                <span key={badge} className="text-xs font-semibold text-primary border border-primary/25 px-4 py-2 rounded-full bg-primary/5">{badge}</span>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
              <a href="https://calendly.com/riffatmohaimen" target="_blank" rel="noopener noreferrer" aria-label="Book a free consultation via Calendly">
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-11 font-semibold glow-primary-sm transition-all duration-300">
                  Book a Consultation <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </a>
              <Link href="/contact" aria-label="Contact Route 2 Migrate">
                <Button variant="outline" className="rounded-full px-8 h-11 font-semibold border-gray-300 text-foreground hover:bg-gray-50">
                  Contact Us
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="py-12 bg-white border-b border-border" aria-label="Key statistics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { val: 500, suf: "+", label: "Clients Helped" },
              { val: 95, suf: "%", label: "Approval Rate" },
              { val: 10, suf: "+", label: "Years Experience" },
              { val: 2, suf: "", label: "Office Locations (CA & BD)" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-serif font-bold text-primary"><AnimatedCounter target={s.val} suffix={s.suf} /></div>
                <div className="text-muted-foreground text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION - Reverted to original layout, added counter animation */}
      <section className="py-28 bg-[#08080f] relative overflow-hidden" aria-labelledby="mission-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div variants={fadeUp}>
                <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Our Mission</span>
                <h2 id="mission-heading" className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6">
                  Making Canada Accessible to Everyone
                </h2>
                <div className="space-y-4 text-white/50 leading-relaxed mb-10">
                  <p>Canada's immigration system is among the most complex legal frameworks in the world. Navigating it without professional guidance risks delays, refusals, and missed opportunities that can set a person back by years.</p>
                  <p>Our mission is to eliminate that risk. By combining licensed RCIC expertise with a deeply personal approach — shaped by real adjudication experience on both sides of the immigration process — we give clients the best possible chance of success.</p>
                </div>

                <div className="relative border border-white/8 rounded-2xl p-6">
                  <Quote className="h-8 w-8 text-primary/40 mb-3" aria-hidden="true" />
                  <blockquote className="text-white/70 leading-relaxed italic">
                    "Immigration isn't just a process — it's the most important journey of a person's life. I've seen applications from both the adjudicator's desk and the consultant's chair. That perspective is what I bring to every client."
                  </blockquote>
                  <p className="text-primary text-sm mt-3 font-medium">—  RCIC Riffat H. Mohaimen</p>
                </div>
              </motion.div>

              <motion.div variants={stagger} className="grid grid-cols-2 gap-4">
                {[
                  { val: 500, suf: "+", l: "Successful Applications" },
                  { val: 95, suf: "%", l: "Approval Rate" },
                  { custom: "CA & BD", l: "Office Locations" },
                  { custom: "RCIC", l: "Licensed Since Feb 2022" },
                  { val: 10, suf: "+", l: "Years of Combined Experience" },
                  { custom: "R710078", l: "RCIC License No." },
                ].map((s) => (
                  <motion.div key={s.l} variants={fadeUp} className="glass-dark rounded-2xl p-5 border border-white/[0.06] hover:border-primary/25 transition-colors">
                    <div className="text-2xl font-serif font-bold text-primary mb-1">
                      {s.custom ? s.custom : <AnimatedCounter target={s.val || 0} suffix={s.suf || ""} />}
                    </div>
                    <div className="text-white/40 text-xs leading-snug">{s.l}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </Section>
        </div>
      </section>

      {/* VISION - Reverted to original layout */}
      <section className="py-28 bg-[#0d0d18] relative overflow-hidden" aria-labelledby="vision-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[100px]" />
          <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-secondary/6 rounded-full blur-[80px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div variants={fadeUp}>
                <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Our Vision</span>
                <h2 id="vision-heading" className="text-4xl sm:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                  A Canada Accessible<br />
                  <span className="text-gradient">to Everyone.</span>
                </h2>
                <p className="text-white/50 leading-relaxed mb-5">To be recognized as Canada's most trusted immigration consultancy — where every qualified immigrant, regardless of background or origin, has access to expert, honest guidance and a genuine path forward.</p>
                <p className="text-white/35 leading-relaxed">We envision a Route 2 Migrate that is the first call families make when they think of Canada — known not just for approvals, but for the trust, care, and integrity woven into every interaction.</p>
              </motion.div>
              <motion.div variants={stagger} className="space-y-4">
                {[
                  { icon: Star, title: "Client-First, Always", desc: "Every decision we make is filtered through one question: what is best for the client?" },
                  { icon: Shield, title: "Regulatory Excellence", desc: "Full compliance with CICC standards — always. Our clients' files are always audit-ready and fully compliant." },
                  { icon: Globe, title: "Global Reach, Personal Touch", desc: "Two offices, two continents — serving clients with the warmth and dedication of a boutique firm." },
                ].map((v) => {
                  const Icon = v.icon;
                  return (
                    <motion.div key={v.title} variants={fadeUp} className="glass-dark rounded-2xl p-6 border border-white/[0.06] hover:border-primary/20 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                          <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-serif font-bold text-white mb-1.5">{v.title}</h3>
                          <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </Section>
        </div>
      </section>

      {/* VALUES — "What We Stand For" with type effect */}
      <section className="py-28 bg-background" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Our Values
              </span>
              <h2 id="values-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-5 min-h-[1.2em] flex items-center justify-center">
                <TypeEffect text="What We Stand For" />
              </h2>
              <p className="text-muted-foreground leading-relaxed">The principles that shape every client interaction, every application decision, and every outcome.</p>
            </motion.div>
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <motion.div key={v.title} variants={fadeUp} className="bg-white border border-border rounded-2xl p-8 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-0.5">
                    <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-5">
                      <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif font-bold text-foreground text-xl mb-3">{v.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </Section>
        </div>
      </section>

      {/* PRINCIPAL CONSULTANT */}
      <section className="py-28 bg-white" aria-labelledby="profile-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
              <motion.div variants={fadeUp} className="lg:col-span-2 relative">
                <div className="sticky top-32">
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                    <img src={riffatPhoto} alt="Riffat H. Mohaimen, Owner and CEO, RCIC" className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="mt-5 relative rounded-2xl bg-gradient-to-b from-[#0d0d18] to-[#08080f] border border-white/[0.08] shadow-2xl">
                    {/* Top accent line */}
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" aria-hidden="true" />

                    {/* Subtle corner glow (positioned inside so we don't need overflow-hidden) */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />

                    {/* Header */}
                    <div className="relative px-6 pt-6 pb-5">
                      <h3 className="font-serif font-bold text-white text-2xl tracking-tight mb-2 leading-tight">
                        Riffat H. Mohaimen
                      </h3>

                      {/* Title and license on the same line */}
                      <div className="flex flex-nowrap items-center gap-2.5 mb-5">
                        <div className="w-1 h-4 bg-primary rounded-full shrink-0" aria-hidden="true" />
                        <p className="text-primary text-xs font-medium tracking-wide whitespace-nowrap">
                          Founder &amp; CEO · Route 2 Migrate · RCIC License R710078
                        </p>
                      </div>

                      {/* Refined badges — all on one line */}
                      <div className="flex flex-nowrap gap-1 justify-center">
                        {["CICC Member", "CAPIC Member", "IRCC Authorised Representative"].map((b) => (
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

                    {/* Divider */}
                    <div className="mx-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" aria-hidden="true" />

                    {/* Logo cards */}
                    <div className="relative px-6 py-5">
                      <div className="grid grid-cols-2 gap-3">
                        <a
                          href="https://www.capic.ca"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative flex items-center justify-center rounded-xl bg-white border border-white/10 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-1 cursor-pointer h-16 sm:h-[68px] p-2"
                          title="Canadian Association of Professional Immigration Consultants"
                          aria-label="Visit CAPIC — Canadian Association of Professional Immigration Consultants"
                        >
                          <img
                            src={capicLogo}
                            alt="CAPIC"
                            className="h-9 sm:h-11 w-auto object-contain max-w-full mx-auto"
                          />
                        </a>
                        <a
                          href="https://college-ic.ca/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative flex items-center justify-center rounded-xl bg-white border border-white/10 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-1 cursor-pointer h-16 sm:h-[68px] p-2"
                          title="College of Immigration and Citizenship Consultants"
                          aria-label="Visit CICC — College of Immigration and Citizenship Consultants"
                        >
                          <img
                            src={rcicLogo}
                            alt="RCIC"
                            className="h-9 sm:h-11 w-auto object-contain max-w-full mx-auto"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="lg:col-span-3">
                <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Principal Consultant</span>
                <h2 id="profile-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
                  The Person Behind Every Application
                </h2>

                <div className="space-y-5 text-muted-foreground leading-relaxed mb-10">
                  <p>
                    Riffat H. Mohaimen is the founder of RMohaimen Immigration Services (Route 2 Migrate) and a Regulated Canadian Immigration Consultant in good standing under CICC license number R710078. She earned a Master's degree from Durham University, UK, before moving to Canada to complete a Graduate Diploma in Canadian Immigration Law — earning her RCIC designation in February 2022.
                  </p>
                  <p>
                    Before dedicating herself fully to Canadian immigration consultancy, Riffat worked at the US Consulate in Dhaka for nearly 6 years, adjudicating both immigration and non-immigration US visa applications. This experience gave her a rare and invaluable perspective on how visa officers think, what makes applications succeed, and the nuances of immigration adjudication that most practitioners never encounter.
                  </p>
                  <p>
                    She then worked as an immigration associate at big-brand multinational immigration law firms in Canada for more than 3 years, collaborating with some of the finest immigration lawyers in the industry. During this period, she developed deep expertise across the full spectrum of Canadian immigration programs and built an extensive network of immigration professionals.
                  </p>
                  <p>
                    Altogether, Riffat brings over 10 years of combined US and Canadian immigration experience — a breadth that is rare among consultants and directly benefits every client who works with Route 2 Migrate.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 mb-10">
                  {expertise.map((ex) => {
                    const Icon = ex.icon;
                    return (
                      <div key={ex.label} className="p-6 bg-background border border-border rounded-2xl" aria-label={`${ex.label} credentials`}>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center">
                            <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                          </div>
                          <h4 className="font-serif font-bold text-foreground">{ex.label}</h4>
                        </div>
                        <ul className="space-y-2">
                          {ex.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                              <span className="text-sm text-muted-foreground">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                <a
                  href="https://calendly.com/riffatmohaimen"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Book a consultation via Calendly"
                >
                  <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 glow-primary-sm transition-all duration-300">
                    Book a Consultation <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Button>
                </a>

                {/* RIFFAT'S STORY — Timeline */}
                <div className="mt-14 pt-10 border-t border-border" aria-labelledby="RCIC_Riffat_H_Mohaimen-story-heading">
                  <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-3 block">Riffat's Story</span>
                  <h3 id="RCIC_Riffat_H_Mohaimen-story-heading" className="text-2xl font-serif font-bold text-foreground mb-8">A Decade in the Making</h3>
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" aria-hidden="true" />
                    <div className="space-y-7">
                      {milestones.map((m) => (
                        <div key={m.year} className="relative flex gap-6">
                          <div className="shrink-0 w-8 flex flex-col items-center" aria-hidden="true">
                            <div className="w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/40 mt-1 relative z-10" />
                          </div>
                          <div className="pb-2">
                            <div className="inline-block text-xs font-bold text-white bg-primary px-3 py-1 rounded-full mb-2">{m.year}</div>
                            <p className="text-muted-foreground text-sm leading-relaxed">{m.event}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Section>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-24 bg-background" aria-labelledby="team-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">The Team</span>
              <h2 id="team-heading" className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">Meet the People Behind Your Journey</h2>
              <p className="text-muted-foreground leading-relaxed">A dedicated team of immigration professionals committed to providing exceptional client service at every step.</p>
            </motion.div>

            {/* Changed lg:grid-cols-4 to lg:grid-cols-3 to remove the blank space */}
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {[
               { name: "Syed Mohd. Zubair Huda Adel", role: "Operations Manager", phone: "", whatsapp: "", email: "zubair@rmigrate.ca", linkedin: "https://www.linkedin.com/in/zubairhuda/", photo: zubairPhoto },
                { name: "Foyaj Ahmmad Farabi", role: "Client Service Executive", phone: "+8801896060702", whatsapp: "8801896060702", email: "farabi@rmigrate.ca", linkedin: "https://www.linkedin.com/in/farbista/", photo: farabiPhoto },
                { name: "S M Juhayer Alam", role: "Education Consultant", phone: "+8801896060703", whatsapp: "8801896060703", email: "juhayer@rmigrate.ca", linkedin: "https://www.linkedin.com/company/route2migrateca", photo: juhayerPhoto },
              ].map((member) => (
                <motion.div key={member.name} variants={fadeUp} className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:border-primary/15 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group hover:-translate-y-1 flex flex-col">
                  {/* Photo with hover overlay */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={member.photo}
                      alt={`${member.name} — ${member.role}`}
                      className="w-full h-full object-cover object-[center_15%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden="true" />
                    {/* Hover contact icons on photo — LinkedIn uses primary (red) like the others */}
                    <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <a href={`tel:${member.phone}`} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all" aria-label={`Call ${member.name}`}>
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a href={`mailto:${member.email}`} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all" aria-label={`Email ${member.name}`}>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all" aria-label={`${member.name} on LinkedIn`}>
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-5 flex-1">
                    <h3 className="font-serif font-bold text-foreground text-[15px] tracking-tight leading-snug mb-0.5 whitespace-nowrap">{member.name}</h3>
                    <p className="text-primary text-sm font-semibold mb-3">{member.role}</p>

                    {/* Always-visible contact row — LinkedIn hover uses primary (red) */}
                    <div className="flex flex-col gap-2">
                      <a href={`tel:${member.phone}`} className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-primary transition-colors group/link" aria-label={`Call ${member.name}`}>
                        <span className="w-6 h-6 rounded-full bg-primary/8 flex items-center justify-center shrink-0 group-hover/link:bg-primary group-hover/link:text-white transition-all">
                          <Phone className="h-3 w-3" aria-hidden="true" />
                        </span>
                        {member.phone}
                      </a>
            
                      <a href={`https://wa.me/${member.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-primary transition-colors group/link" aria-label={`WhatsApp ${member.name}`}>
                        <span className="w-6 h-6 rounded-full bg-primary/8 flex items-center justify-center shrink-0 group-hover/link:bg-primary group-hover/link:text-white transition-all">
                          <WhatsAppIcon className="h-3 w-3" />
                        </span>
                        {member.whatsapp}
                      </a>
                      <a href={`mailto:${member.email}`} className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-primary transition-colors group/link" aria-label={`Email ${member.name}`}>
                        <span className="w-6 h-6 rounded-full bg-primary/8 flex items-center justify-center shrink-0 group-hover/link:bg-primary group-hover/link:text-white transition-all">
                          <Mail className="h-3 w-3" aria-hidden="true" />
                        </span>
                        {member.email}
                      </a>
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-primary transition-colors group/link" aria-label={`${member.name} on LinkedIn`}>
                        <span className="w-6 h-6 rounded-full bg-primary/8 flex items-center justify-center shrink-0 group-hover/link:bg-primary group-hover/link:text-white transition-all">
                          <Linkedin className="h-3 w-3" aria-hidden="true" />
                        </span>
                        LinkedIn Profile
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Section>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background" aria-label="About page call to action">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Section>
            <motion.div variants={fadeUp}>
              <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Ready to Work with a Real Expert?</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-xl mx-auto">Speak directly with RCIC Riffat H. Mohaimen, bringing 10+ years of Canadian immigration experience and a personalized approach to every client. With offices in Canada and Bangladesh, expert guidance is within reach.</p>
              <a
                href="https://calendly.com/riffatmohaimen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book a free consultation via Calendly"
              >
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 h-14 text-base font-semibold glow-primary-sm hover:scale-105 transition-all duration-300">
                  Book Consultation <ArrowRight aria-hidden="true" />
                </Button>
              </a>
            </motion.div>
          </Section>
        </div>
      </section>
      <Footer />
    </div>
  );
}
