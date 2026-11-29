"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Lenis from "lenis";
import emailjs from "@emailjs/browser";
import {
  Play,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  X,
  FileText,
  Mail,
  MapPin,
  Phone,
  Code2,
  Cloud,
  Cpu,
  Layers,
  Database,
  Server,
  Terminal,
  Boxes,
  Zap,
  Globe,
  GraduationCap,
  Trophy,
  Briefcase,
  Eye,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  LayoutGrid,
  Rows3,
  Menu,
} from "lucide-react";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

const Github = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const Linkedin = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const TOOL_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  aws: Cloud,
  nextjs: Globe,
  langgraph: Cpu,
  kotlin: Terminal,
  react: Layers,
  mongodb: Database,
  redis: Zap,
  typescript: Code2,
  docker: Boxes,
  nodejs: Server,
  gcp: Cloud,
};

interface ToolCard {
  id: string;
  name: string;
  fig: string;
  index: string;
  baseAngle: number;
  yOffset: number;
  glyph: string;
}

const TOOL_CARDS: ToolCard[] = [
  { id: "aws", name: "AWS Bedrock", fig: "FIG. 01", index: "T/01", baseAngle: 0.0, yOffset: 2, glyph: "AWS" },
  { id: "nextjs", name: "Next.js", fig: "FIG. 02", index: "T/02", baseAngle: 0.58, yOffset: -1, glyph: "N" },
  { id: "langgraph", name: "LangGraph", fig: "FIG. 03", index: "T/03", baseAngle: 1.15, yOffset: -4, glyph: "LG" },
  { id: "kotlin", name: "Kotlin", fig: "FIG. 04", index: "T/04", baseAngle: 1.72, yOffset: -6, glyph: "K" },
  { id: "react", name: "React", fig: "FIG. 05", index: "T/05", baseAngle: 2.3, yOffset: -5, glyph: "R" },
  { id: "mongodb", name: "MongoDB", fig: "FIG. 06", index: "T/06", baseAngle: 2.88, yOffset: -2, glyph: "M" },
  { id: "redis", name: "Redis", fig: "FIG. 07", index: "T/07", baseAngle: 3.45, yOffset: 1, glyph: "RD" },
  { id: "typescript", name: "TypeScript", fig: "FIG. 08", index: "T/08", baseAngle: 4.02, yOffset: 3, glyph: "TS" },
  { id: "docker", name: "Docker", fig: "FIG. 09", index: "T/09", baseAngle: 4.6, yOffset: 1, glyph: "DK" },
  { id: "nodejs", name: "Node.js", fig: "FIG. 10", index: "T/10", baseAngle: 5.18, yOffset: 3, glyph: "JS" },
  { id: "gcp", name: "GCP", fig: "FIG. 11", index: "T/11", baseAngle: 5.72, yOffset: 0, glyph: "GC" },
];

interface CaseStudy {
  id: string;
  num: string;
  shortName: string;
  category: "AGENTIC AI & SYSTEMS" | "BACKEND & PROTOCOLS" | "FULL-STACK & WEB" | "GAME DEV";
  fig: string;
  title: string;
  type: string;
  badge: string;
  services: string;
  desc: string;
  bullets: string[];
  img: string;
  caption: string;
  dims: string;
  repoUrl?: string;
  liveUrl?: string;
  embedUrl?: string;
  iframeBlocked?: boolean;
  reverse: boolean;
}

const CASES: CaseStudy[] = [
  {
    id: "case-zerogrid",
    num: "01 / 06",
    shortName: "ZeroGrid",
    category: "BACKEND & PROTOCOLS",
    fig: "FIG. 01 — ZeroGrid",
    title: "ZEROGRID",
    type: "OFFLINE MESH & AGENTIC RESPONSE",
    badge: "BHARAT BUILDS",
    services: "KOTLIN, WI-FI DIRECT, BLE, AWS BEDROCK, STRANDS SDK",
    desc: "Serverless P2P mesh on Android achieving multi-hop relay up to 8 hops with under 5% packet drop during total network blackouts, paired with a 4-phase AWS multi-agent flood-response triage pipeline.",
    bullets: [
      "Engineered a serverless P2P mesh on Android (Kotlin, Compose) over Wi-Fi Direct and BLE with a binary packet protocol, TTL hop control, store-and-forward, and a 500-slot LRU dedup cache.",
      "Secured communications using Curve25519 and AES-256-GCM E2E encryption with zero-trust node forwarding, CRC32 chunk-validated file transfers, and rapid SOS flood-broadcasting.",
      "Prevented SOS loss on connectivity drops by dispatching every alert over the mesh and cloud in parallel, with WorkManager exponential-backoff retry for offline uploads.",
      "Automated flood-response triage on AWS (ECS Fargate, Bedrock, Strands Agents SDK) via a 4-phase multi-agent pipeline scoring alerts with a 65% weighted confidence threshold.",
      "Eliminated double-booking of a 160-admin rescue roster using MongoDB 2dsphere matching and atomic ElastiCache Redis locks, and gated 33kV breaker isolation in DynamoDB behind an ICU tie-line check.",
    ],
    img: "/projects/zerogrid.jpg",
    caption: "ZeroGrid / P2P Mesh & AWS Triage",
    dims: "1134 × 708",
    repoUrl: "https://github.com/hehemohit/Zero_Grid",
    liveUrl: "https://master.dyb9dpeoxofx1.amplifyapp.com",
    reverse: false,
  },
  {
    id: "case-fitmatrix",
    num: "02 / 06",
    shortName: "FitMatrix",
    category: "AGENTIC AI & SYSTEMS",
    fig: "FIG. 02 — FitMatrix",
    title: "FITMATRIX",
    type: "AGENTIC AI PERSONAL TRAINER",
    badge: "SUPERVISOR-WORKER",
    services: "REACT NATIVE, HEALTH CONNECT, SSE, MMKV, SQLITE",
    desc: "Autonomous coaching engine using a Supervisor-Worker topology with 5 domain agents (diet, workout, recovery, lifestyle, progress) synchronized via a centralized blackboard JSON state.",
    bullets: [
      "Built an autonomous coaching engine using a Supervisor-Worker topology with 5 domain agents (diet, workout, recovery, lifestyle, progress) synchronized via a centralized blackboard JSON state.",
      "Engineered a native health data pipeline bridging Android Health Connect (react-native-health-connect) with Garmin, Whoop, and Galaxy Watch, resolving sync delays, 30-day caps, and metric deduplication.",
      "Separated TDEE, macronutrient, and 1RM calculations into deterministic services while LLM agents handle contextual reasoning, streaming sub-second adaptive recommendations over SSE on an offline-first client (MMKV/SQLite).",
    ],
    img: "/projects/fitmatrix.jpg",
    caption: "FitMatrix / 5-Agent Coaching Engine",
    dims: "1134 × 701",
    repoUrl: "https://github.com/hehemohit/FitMatrix",
    liveUrl: "https://fit-matrix-rose.vercel.app",
    reverse: true,
  },
  {
    id: "case-eduable",
    num: "03 / 06",
    shortName: "EduAble",
    category: "AGENTIC AI & SYSTEMS",
    fig: "FIG. 03 — EduAble",
    title: "EDUABLE PLATFORM",
    type: "AI ACCESSIBILITY PLATFORM",
    badge: "1ST / 500+ TEAMS",
    services: "MERN, TYPESCRIPT, WHATSAPP BOT, GCS",
    desc: "AI-driven accessibility platform awarded 1st Place out of 500+ teams at CODE AUTOMATA 2.1, featuring a WhatsApp Business Bot serving <2s real-time multimodal queries.",
    bullets: [
      "Built an accessibility platform (MERN, TypeScript) awarded 1st of 500+ teams at CODE AUTOMATA 2.1 Hackathon.",
      "Deployed a WhatsApp Business Bot serving <2s real-time queries for students with visual, auditory, and cognitive impairments.",
      "Integrated Google Cloud Storage (GCS) pipelines to manage 1,000+ multimodal assets with secure, role-based access controls.",
    ],
    img: "/projects/eduable.png",
    caption: "EduAble / CODE AUTOMATA 2.1 Winner",
    dims: "1134 × 708",
    liveUrl: "https://edu-able.vercel.app",
    reverse: false,
  },
  {
    id: "case-studyfocus",
    num: "04 / 06",
    shortName: "StudyFocus",
    category: "FULL-STACK & WEB",
    fig: "FIG. 04 — StudyFocus",
    title: "STUDYFOCUS",
    type: "PRODUCTIVITY & LEARNING APP",
    badge: "FULL-STACK WEB",
    services: "NEXT.JS, TYPESCRIPT, TAILWIND, CLOUD",
    desc: "Focused learning and productivity web application built for distraction-free study sessions, task tracking, and adaptive workflows.",
    bullets: [
      "Designed and engineered a focused study and productivity workspace with clean session timers and progress tracking.",
      "Built responsive, accessible UI flows with Next.js and TypeScript.",
    ],
    img: "/projects/study-app.png",
    caption: "StudyFocus / Web Platform",
    dims: "1134 × 708",
    liveUrl: "https://edu-able.vercel.app",
    iframeBlocked: true,
    reverse: true,
  },
  {
    id: "case-parcos",
    num: "05 / 06",
    shortName: "Parcos",
    category: "FULL-STACK & WEB",
    fig: "FIG. 05 — Parcos E-Commerce",
    title: "PARCOS",
    type: "E-COMMERCE ARCHITECTURE",
    badge: "+23.6% MOBILE CONV.",
    services: "MAGENTO, RESPONSIVE UI, LINUX PIPELINES",
    desc: "Refactored Magento frontend architecture for luxury beauty retailer Parcos to implement responsive design, cutting mobile load times and driving a 23.6% lift in mobile conversions across Linux deployment pipelines.",
    bullets: [
      "Refactored Magento frontend architecture for client site Parcos to implement responsive design across mobile and desktop viewports.",
      "Cut mobile page load times and drove a 23.6% lift in mobile conversions across Linux deployment pipelines.",
    ],
    img: "/projects/parcos-landing.jpg",
    caption: "Parcos / Magento Storefront",
    dims: "1134 × 708",
    liveUrl: "https://www.parcos.com",
    iframeBlocked: true,
    reverse: false,
  },
  {
    id: "case-unity",
    num: "06 / 06",
    shortName: "3D Game",
    category: "GAME DEV",
    fig: "FIG. 06 — Interactive 3D & Game Dev",
    title: "UNITY 3D",
    type: "INTERACTIVE SYSTEMS",
    badge: "C# · UNITY",
    services: "UNITY, C#, PHYSICS, SHADERS",
    desc: "Interactive 3D environments, real-time physics, and C# gameplay systems built with Unity.",
    bullets: [
      "Engineered custom C# gameplay mechanics, physics interactions, and camera controllers in Unity.",
      "Optimized asset pipelines and real-time rendering performance.",
    ],
    img: "/projects/game-dev.png",
    caption: "Unity 3D / C# Interactive Systems",
    dims: "1134 × 708",
    liveUrl: "https://www.youtube.com/watch?v=1puGorRnhxo",
    embedUrl: "https://www.youtube.com/embed/1puGorRnhxo",
    reverse: true,
  },
];

const EXPERIENCES = [
  {
    period: "OCT 2026 – PRESENT",
    role: "AI SYSTEMS ENGINEER INTERN",
    company: "FORSYT, INDIA (HYBRID)",
    bullets: [
      "Built a dedicated internal admin platform to manage the full product design lifecycle.",
      "Optimized the core backend with code and decision-logic improvements; added caching to cut API costs.",
      "Implemented the JEV System 1 decision model for more efficient, faster decision-making.",
    ],
  },
  {
    period: "AUG 2025 – JAN 2026",
    role: "DEVELOPER INTERN",
    company: "DIGITALVIGYAPAN, BORIVALI",
    bullets: [
      "Architected an agentic multi-stage pipeline that turned raw video scripts into SEO-optimized titles, descriptions and e-commerce product recommendations, plus a multi-agent feedback loop where agents cross-analyze post-publish analytics (retention, click-through, drop-offs) to generate optimization briefs and debriefs for the marketing team.",
      "Engineered a custom internal automation suite using React, Node.js, and MongoDB; enforced strict schema validation, reducing data fault rates by 70% and accelerating team publishing throughput by 15%.",
      "Built a centralized CMS on GCP integrating YouTube Data, Meta Graph, and LinkedIn APIs to automate multi-channel publishing, saving 10+ manual hours weekly and expanding reach by 25%.",
      "Refactored Magento frontend architecture for client site Parcos to implement responsive design, cutting mobile load times and driving a 23.6% lift in mobile conversions across Linux deployment pipelines.",
    ],
  },
];

function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

const ABOUT_DISCIPLINES = [
  "AGENTIC AI SYSTEMS",
  "MULTI-AGENT OPS",
  "P2P MESH NETWORKS",
  "FULL-STACK PLATFORMS",
  "CLOUD INFRASTRUCTURE",
];

const ABOUT_TRACK_ITEMS = [
  ABOUT_DISCIPLINES[ABOUT_DISCIPLINES.length - 1], // [0] buffer top
  ...ABOUT_DISCIPLINES,                           // [1..5]
  ABOUT_DISCIPLINES[0],                           // [6] clone for smooth infinite loop
  ABOUT_DISCIPLINES[1],                           // [7] buffer bottom
];

function AboutDisciplinesReel() {
  const [slot, setSlot] = useState<number>(1);
  const [transitionEnabled, setTransitionEnabled] = useState<boolean>(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTransitionEnabled(true);
      setSlot((prev) => prev + 1);
    }, 2400);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (slot === 6) {
      // 650ms after the smooth animation to slot 6 finishes, snap back to slot 1 seamlessly
      const timeout = setTimeout(() => {
        setTransitionEnabled(false);
        setSlot(1);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setTransitionEnabled(true);
          });
        });
      }, 650);
      return () => clearTimeout(timeout);
    }
  }, [slot]);

  return (
    <div className="flex items-center gap-4 sm:gap-7 py-2 select-none">
      <span className="font-mono text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-black/55 shrink-0">
        I BUILD
      </span>

      {/* Viewport: 3 lines tall with subtle edge gradient mask */}
      <div
        className="relative h-[8.25rem] sm:h-[9.75rem] md:h-[11.25rem] overflow-hidden"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        {/* Kinetic Sliding Track */}
        <div
          className="flex flex-col will-change-transform"
          style={{
            transform: `translateY(-${(slot - 1) * (100 / ABOUT_TRACK_ITEMS.length)}%)`,
            transition: transitionEnabled
              ? "transform 650ms cubic-bezier(0.16, 1, 0.3, 1)"
              : "none",
          }}
        >
          {ABOUT_TRACK_ITEMS.map((item, idx) => {
            const isActive = idx === slot;
            return (
              <div
                key={idx}
                className="h-[2.75rem] sm:h-[3.25rem] md:h-[3.75rem] flex items-center"
              >
                <div className="relative inline-flex items-center px-3 sm:px-4 py-1">
                  {/* Technical Viewfinder Corner Brackets on the Active Slot */}
                  <span
                    className={`absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-black transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"
                    }`}
                  />
                  <span
                    className={`absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-black transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-black transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-black transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"
                    }`}
                  />
                  {/* Technical Crosshair Tick on bottom-right */}
                  <span
                    className={`absolute -bottom-2.5 right-0 font-mono text-[9px] text-black/40 font-bold select-none transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  >
                    +
                  </span>

                  {/* Discipline Title */}
                  <span
                    className={`text-lg sm:text-2xl md:text-3xl lg:text-[2.1rem] font-black uppercase tracking-tight whitespace-nowrap leading-none text-black transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? "opacity-100 scale-100"
                        : "opacity-30 scale-[0.96] blur-[0.3px]"
                    }`}
                  >
                    {item}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function MohitJangidScreen() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const workRef = useRef<HTMLElement | null>(null);
  const [scrollP, setScrollP] = useState<number>(0);
  const [workEntered, setWorkEntered] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [modalTab, setModalTab] = useState<"preview" | "brief">("preview");
  const [originRect, setOriginRect] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const [modalExpanded, setModalExpanded] = useState<boolean>(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, normX: 0, normY: 0 });
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const [orbitAngle, setOrbitAngle] = useState<number>(0);
  const [glitchSeed, setGlitchSeed] = useState<number>(0);
  const [mounted, setMounted] = useState<boolean>(false);
  const [introP, setIntroP] = useState<number>(0);
  const [introDone, setIntroDone] = useState<boolean>(false);
  const [segwayLabel, setSegwayLabel] = useState<string | null>(null);
  const [wipePhase, setWipePhase] = useState<"idle" | "enter" | "exit">("idle");
  const [wipeDark, setWipeDark] = useState<boolean>(true);
  const [navVisible, setNavVisible] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("HOME");
  const [projectView, setProjectView] = useState<"cards" | "showcase">("cards");
  const [projectCategory, setProjectCategory] = useState<string>("ALL PROJECTS");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [isSubmittingContact, setIsSubmittingContact] = useState<boolean>(false);
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);
  const [contactError, setContactError] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientRef = useRef<{ gain: GainNode; oscs: OscillatorNode[] } | null>(null);
  const soundEnabledRef = useRef<boolean>(true);
  const introCueRef = useRef<number>(0);
  const prevSectionRef = useRef<string>("HOME");
  const lastSectionWhooshRef = useRef<number>(0);
  const lenisRef = useRef<Lenis | null>(null);
  const segwayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelVelRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);
  const haloTouchRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    axis: "x" | "y" | null;
    velocity: number;
  }>({ active: false, startX: 0, startY: 0, lastX: 0, lastTime: 0, axis: null, velocity: 0 });

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const getAudioCtx = (): AudioContext | null => {
    if (typeof window === "undefined") return null;
    try {
      if (!audioCtxRef.current) {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) return null;
        audioCtxRef.current = new AudioCtor();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  };

  const stopAmbientPad = () => {
    const amb = ambientRef.current;
    const ctx = audioCtxRef.current;
    if (!amb || !ctx) return;
    try {
      amb.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
      setTimeout(() => {
        amb.oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            // ignore
          }
        });
      }, 350);
    } catch {
      // ignore
    }
    ambientRef.current = null;
  };

  const startAmbientPad = () => {
    if (!soundEnabledRef.current || ambientRef.current) return;
    const ctx = getAudioCtx();
    if (!ctx || ctx.state === "suspended") return;
    try {
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.2);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(320, ctx.currentTime);

      const osc1 = ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(55, ctx.currentTime); // A1 deep sub

      const osc2 = ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(110, ctx.currentTime); // A2 warm body

      const osc3 = ctx.createOscillator();
      osc3.type = "sine";
      osc3.frequency.setValueAtTime(164.81, ctx.currentTime); // E3 fifth shimmer

      osc1.connect(filter);
      osc2.connect(filter);
      osc3.connect(filter);
      filter.connect(master);
      master.connect(ctx.destination);

      osc1.start();
      osc2.start();
      osc3.start();
      ambientRef.current = { gain: master, oscs: [osc1, osc2, osc3] };
    } catch {
      // ignore
    }
  };

  const playWhoosh = (duration = 0.55, startFreq = 180, endFreq = 1500, peakGain = 0.14) => {
    if (!soundEnabledRef.current) return;
    const ctx = getAudioCtx();
    if (!ctx || ctx.state === "suspended") return;
    try {
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.setValueAtTime(2.2, ctx.currentTime);
      filter.frequency.setValueAtTime(startFreq, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration * 0.75);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(peakGain, ctx.currentTime + duration * 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
      noise.stop(ctx.currentTime + duration);
    } catch {
      // ignore
    }
  };

  const playBoom = () => {
    if (!soundEnabledRef.current) return;
    const ctx = getAudioCtx();
    if (!ctx || ctx.state === "suspended") return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(125, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(36, ctx.currentTime + 0.38);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    if (soundEnabled) {
      startAmbientPad();
    } else {
      stopAmbientPad();
    }
  }, [soundEnabled]);

  useEffect(() => {
    const unlockAudio = () => {
      if (!soundEnabledRef.current) return;
      const ctx = getAudioCtx();
      if (ctx) {
        ctx.resume().then(() => {
          startAmbientPad();
        }).catch(() => {});
      }
    };
    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio, { passive: true });
    window.addEventListener("wheel", unlockAudio, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      window.removeEventListener("wheel", unlockAudio);
      stopAmbientPad();
    };
  }, []);

  // Starting cinematic loading sequence (4.8s, skippable anytime) with synced ambient, whoosh & boom cues
  useEffect(() => {
    if (introDone) return;
    let raf = 0;
    const duration = 4800;
    const start = performance.now();
    const triggerIntroCue = (freq: number, type: OscillatorType, dur: number, vol = 0.05) => {
      if (!soundEnabledRef.current) return;
      const ctx = getAudioCtx();
      if (!ctx || ctx.state === "suspended") return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(vol, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + dur);
      } catch {
        // ignore
      }
    };

    const step = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / duration);
      setIntroP(p);

      // Synced ambient + whoosh + letter + boom cues for each beat of the intro sequence
      if (p >= 0.02 && introCueRef.current < 1) {
        introCueRef.current = 1;
        startAmbientPad();
        playWhoosh(0.45, 160, 750, 0.09);
      } else if (p >= 0.13 && introCueRef.current < 2) {
        introCueRef.current = 2;
        playWhoosh(0.55, 220, 1500, 0.14); // Box + dotted guides expand
      } else if (p >= 0.34 && introCueRef.current < 3) {
        introCueRef.current = 3;
        triggerIntroCue(420, "sine", 0.09, 0.045);
      } else if (p >= 0.37 && introCueRef.current < 4) {
        introCueRef.current = 4;
        triggerIntroCue(480, "sine", 0.09, 0.045);
      } else if (p >= 0.4 && introCueRef.current < 5) {
        introCueRef.current = 5;
        triggerIntroCue(540, "sine", 0.09, 0.045);
      } else if (p >= 0.43 && introCueRef.current < 6) {
        introCueRef.current = 6;
        triggerIntroCue(600, "sine", 0.09, 0.045);
      } else if (p >= 0.46 && introCueRef.current < 7) {
        introCueRef.current = 7;
        triggerIntroCue(680, "sine", 0.11, 0.05);
      } else if (p >= 0.49 && introCueRef.current < 8) {
        introCueRef.current = 8;
        playBoom(); // Sub-bass boom on scale-down punch
      } else if (p >= 0.57 && introCueRef.current < 9) {
        introCueRef.current = 9;
        playWhoosh(0.65, 140, 1100, 0.13); // Silhouette rise whoosh
      } else if (p >= 0.78 && introCueRef.current < 10) {
        introCueRef.current = 10;
        playWhoosh(0.6, 320, 2200, 0.15); // Hyper-speed orbit & Home blend whoosh
      }

      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setIntroDone(true);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [introDone]);

  // Play clean directional whoosh when scrolling into a new section
  useEffect(() => {
    if (!introDone) {
      prevSectionRef.current = activeSection;
      return;
    }
    if (activeSection === prevSectionRef.current) return;

    const order = ["HOME", "AI ENGINEER", "PROJECTS", "EXPERIENCE", "SKILLS", "ABOUT", "CONTACT"];
    const prevIdx = order.indexOf(prevSectionRef.current);
    const nextIdx = order.indexOf(activeSection);
    prevSectionRef.current = activeSection;

    const now = performance.now();
    if (now - lastSectionWhooshRef.current < 350) return;
    lastSectionWhooshRef.current = now;

    if (nextIdx > prevIdx) {
      playWhoosh(0.42, 220, 1250, 0.085); // Scrolling down into new section
    } else {
      playWhoosh(0.36, 900, 260, 0.065); // Scrolling back up
    }
  }, [activeSection, introDone]);

  // Wheel impulse: scrolling down accelerates forward, scrolling up reverses rotation in opposite direction
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const clampedDelta = Math.max(-180, Math.min(180, e.deltaY));
      wheelVelRef.current = Math.max(-4.5, Math.min(4.5, wheelVelRef.current + clampedDelta * 0.012));
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  // Periodic horizontal slice glitch burst
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const triggerGlitch = () => {
      setGlitchSeed(Math.random() + 0.1);
      setTimeout(() => setGlitchSeed(Math.random() + 0.1), 70);
      setTimeout(() => setGlitchSeed(Math.random() + 0.1), 140);
      setTimeout(() => setGlitchSeed(0), 220);
      timeoutId = setTimeout(triggerGlitch, 3800 + Math.random() * 2400);
    };
    timeoutId = setTimeout(triggerGlitch, 2200);
    return () => clearTimeout(timeoutId);
  }, []);

  // Continuous 3D orbital rotation around the silhouette head + wheel direction reversal
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const baseSpeed = hoveredTool ? 0.05 : 0.42;
      if (haloTouchRef.current.axis !== "x") {
        // Exponentially damp wheel / swipe impulse back to 0
        wheelVelRef.current *= Math.pow(0.08, dt);
        if (Math.abs(wheelVelRef.current) < 0.002) wheelVelRef.current = 0;

        setOrbitAngle((prev) => prev + dt * (baseSpeed + wheelVelRef.current));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hoveredTool]);

  // Lenis smooth scroll + scroll-driven progress across the pinned hero section
  useEffect(() => {
    const update = () => {
      const el = stageRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const totalScrollable = el.offsetHeight - window.innerHeight;
        if (totalScrollable > 0) {
          const progress = clamp(-rect.top / totalScrollable, 0, 1);
          setScrollP(progress);
        }
      }
      const wEl = workRef.current;
      if (wEl) {
        const wRect = wEl.getBoundingClientRect();
        setWorkEntered(wRect.top < window.innerHeight * 0.55);
      }

      // Track active section for left side navigation rail
      const vh = window.innerHeight * 0.45;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      const sections: Array<[string, string]> = [
        ["contact", "CONTACT"],
        ["about", "ABOUT"],
        ["services", "SKILLS"],
        ["experience", "EXPERIENCE"],
        ["work", "PROJECTS"],
      ];
      let found = atBottom ? "CONTACT" : "";
      if (!found) {
        for (const [id, label] of sections) {
          const sec = document.getElementById(id);
          if (sec && sec.getBoundingClientRect().top <= vh) {
            found = label;
            break;
          }
        }
      }
      if (!found) {
        const heroEl = stageRef.current;
        if (heroEl) {
          const heroP = clamp(-heroEl.getBoundingClientRect().top / Math.max(1, heroEl.offsetHeight - window.innerHeight), 0, 1);
          found = heroP > 0.55 ? "AI ENGINEER" : "HOME";
        } else {
          found = "HOME";
        }
      }
      setActiveSection(found);

      const y = window.scrollY;
      if (y < 80) {
        setNavVisible(true);
      } else if (y > lastScrollYRef.current + 6) {
        setNavVisible(false);
      } else if (y < lastScrollYRef.current - 6) {
        setNavVisible(true);
      }
      lastScrollYRef.current = y;
    };

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", update);

    let raf = 0;
    const rafLoop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(rafLoop);
    };
    raf = requestAnimationFrame(rafLoop);

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis background scroll during intro sequence or when fullscreen project view is open
  useEffect(() => {
    if (selectedCase || !introDone) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [selectedCase, introDone]);

  useEffect(() => {
    if (!selectedCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalExpanded(false);
        setTimeout(() => {
          setSelectedCase(null);
          setOriginRect(null);
        }, 420);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCase]);

  const openCaseFullscreen = (item: CaseStudy, sourceEl?: HTMLElement | null) => {
    const rect = sourceEl?.getBoundingClientRect();
    if (rect) {
      setOriginRect({ top: rect.top, left: rect.left, width: rect.width, height: rect.height });
    } else {
      setOriginRect({
        top: window.innerHeight * 0.15,
        left: window.innerWidth * 0.15,
        width: window.innerWidth * 0.7,
        height: window.innerHeight * 0.7,
      });
    }
    setModalExpanded(false);
    setModalTab("preview");
    setSelectedCase(item);
    playSound(540);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setModalExpanded(true);
      });
    });
  };

  const closeCaseFullscreen = () => {
    setModalExpanded(false);
    playSound(420);
    setTimeout(() => {
      setSelectedCase(null);
      setOriginRect(null);
    }, 420);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const normX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const normY = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    setMousePos({ x: e.clientX, y: e.clientY, normX, normY });
  };

  const playSound = (freq = 440, type: OscillatorType = "sine", duration = 0.08) => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // ignore
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) setTimeout(() => playSound(680, "triangle", 0.14), 50);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingContact(true);
    setContactError(false);

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      const bodyText = `From: ${contactForm.name} (${contactForm.email})\n\n${contactForm.message}`;
      window.location.href = `mailto:mohit.jangid2805@gmail.com?subject=${encodeURIComponent(
        `New Portfolio Contact: ${contactForm.name}`
      )}&body=${encodeURIComponent(bodyText)}`;
      setContactSubmitted(true);
      setContactForm({ name: "", email: "", message: "" });
      setIsSubmittingContact(false);
      return;
    }

    try {
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: contactForm.name,
          from_email: contactForm.email,
          to_name: "Mohit",
          message: contactForm.message,
          subject: `New Portfolio Contact: ${contactForm.name}`,
        },
        EMAILJS_PUBLIC_KEY
      );

      if (result.status === 200) {
        setContactSubmitted(true);
        setContactForm({ name: "", email: "", message: "" });
      } else {
        setContactError(true);
      }
    } catch {
      setContactError(true);
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const scrollToStageProgress = (targetP: number) => {
    const el = stageRef.current;
    if (!el) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    const top = el.offsetTop + totalScrollable * targetP;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(top, {
        duration: 1.45,
        easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      });
    } else {
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const navigateWithSegway = (e: React.MouseEvent, targetId: string, label: string, offset = 0) => {
    e.preventDefault();
    if (wipePhase !== "idle") return;
    playSound(560, "triangle", 0.12);

    // Use contrasting staircase color so the enter wipe is always clearly visible over the current screen
    setWipeDark(isLightHud);
    setSegwayLabel(label);
    setWipePhase("enter");
    if (segwayTimerRef.current) clearTimeout(segwayTimerRef.current);

    const targetEl = document.getElementById(targetId);

    // Wait until all 10 staggered columns finish covering the 1st screen (~620ms), then jump underneath & exit upward
    setTimeout(() => {
      if (targetEl) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetEl, { immediate: true, offset });
        } else {
          targetEl.scrollIntoView();
        }
      }
      setWipePhase("exit");
    }, 620);

    segwayTimerRef.current = setTimeout(() => {
      setWipePhase("idle");
      setSegwayLabel(null);
    }, 1260);
  };

  // Scroll-driven animation keyframes
  const toCreative = smoothstep(0.18, 0.36, scrollP);
  const toPortal = smoothstep(0.52, 0.78, scrollP);
  const toDesigner = smoothstep(0.68, 0.84, scrollP);

  const silShiftX = isMobile
    ? scrollP < 0.55
      ? lerp(22, 24, toCreative)
      : lerp(24, 16, smoothstep(0.55, 0.75, scrollP))
    : scrollP < 0.55
    ? lerp(0, 29, toCreative)
    : lerp(29, 0, smoothstep(0.55, 0.75, scrollP));

  const silShiftY = isMobile
    ? scrollP < 0.55
      ? lerp(6, 10, toCreative)
      : lerp(10, 6, smoothstep(0.55, 0.78, scrollP))
    : scrollP < 0.55
    ? lerp(14, 28, toCreative)
    : lerp(28, 14, smoothstep(0.55, 0.78, scrollP));

  const silScale = isMobile
    ? scrollP < 0.55
      ? lerp(1, 0.86, toCreative)
      : lerp(0.86, 1.04, smoothstep(0.55, 0.78, scrollP))
    : scrollP < 0.55
    ? lerp(1, 0.52, toCreative)
    : lerp(0.52, 1.02, smoothstep(0.55, 0.78, scrollP));

  const portalRadius = lerp(0, 145, toPortal);
  const portalCenterX = 50 + silShiftX;
  const portalCenterY = isMobile ? 48 + (silShiftY - 6) * 0.8 : 54 + (silShiftY - 14) * 0.8;

  const identityOpacity = 1 - smoothstep(0.16, 0.28, scrollP);
  const creativeOpacity = smoothstep(0.22, 0.34, scrollP) * (1 - smoothstep(0.54, 0.68, scrollP));
  const designerOpacity = smoothstep(0.58, 0.72, scrollP);

  const totalFrames = Math.round(lerp(51 + 24, 27 + 24 * 5, scrollP));
  const secs = Math.floor(totalFrames / 24);
  const frames = totalFrames % 24;
  const formattedTimecode = `00:00:0${secs}:${String(frames).padStart(2, "0")}`;

  const isLightHud = scrollP <= 0.65 || workEntered;
  const chapterText = workEntered
    ? "04 / 08 — WORK"
    : scrollP > 0.6
    ? "03 / 08 — DISCIPLINE"
    : "02 / 08 — IDENTITY";

  // Intro loading sequence keyframes with non-linear curves (0.0 -> 1.0)
  const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);
  const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const easeInExpo = (t: number) => (t <= 0 ? 0 : Math.pow(2, 10 * (t - 1)));
  const easeInOutQuart = (t: number) =>
    t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  const easeOutBack = (t: number) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  const introBoxExpand = easeOutExpo(seg(introP, 0.1, 0.27));
  const introLightPhase =
    easeInOutQuart(seg(introP, 0.2, 0.28)) * (1 - easeInExpo(seg(introP, 0.56, 0.63)));
  const introDottedDraw = easeOutExpo(seg(introP, 0.25, 0.36));
  const introHelloRise = easeInExpo(seg(introP, 0.54, 0.63));
  // Boom scale-down punch once all letters land (0.48 -> 0.56)
  const introHelloBoom =
    introP < 0.48
      ? lerp(1.04, 1.0, easeOutExpo(seg(introP, 0.26, 0.48)))
      : lerp(1.0, 0.88, easeOutBack(seg(introP, 0.48, 0.56)));

  const introDarkPhase = easeInOutQuart(seg(introP, 0.57, 0.65));
  const introSilRise = easeOutExpo(seg(introP, 0.58, 0.74));
  const introSidePanels =
    easeOutExpo(seg(introP, 0.64, 0.74)) * (1 - easeInExpo(seg(introP, 0.84, 0.94)));
  // Very slow orbit at first, then sudden hyper-acceleration before mixing into Home
  const introOrbitT = seg(introP, 0.57, 0.95);
  const introOrbitAngle = introOrbitT * 1.15 + Math.pow(introOrbitT, 4.2) * 24;
  const introFadeOut = 1 - easeInOutQuart(seg(introP, 0.86, 1.0));
  const introTimeTotal = Math.round(introP * 4.8 * 24);
  const introTimecode = `00:00:0${Math.floor(introTimeTotal / 24)}:${String(introTimeTotal % 24).padStart(2, "0")}`;

  return (
    <div
      onMouseMove={handleMouseMove}
      className="min-h-screen w-full relative select-none bg-[#0C0815] text-[#EDECF1]"
    >
      {/* STARTING CINEMATIC LOADING SEQUENCE */}
      {!introDone && (
        <div
          aria-label="Intro Loading Sequence"
          style={{ opacity: Number(introFadeOut.toFixed(4)) }}
          className="fixed inset-0 z-[70] overflow-hidden bg-[#0B0911] text-[#EDECF1] select-none"
        >
          {/* Beat 1 & 2: Expanding Center Box + Light Grid Canvas */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#C8C3D6] transition-none pointer-events-none"
            style={{
              width:
                introBoxExpand < 0.01
                  ? "104px"
                  : `calc(${lerp(104, 100, introBoxExpand)}px + ${introBoxExpand * 100}vw)`,
              height:
                introBoxExpand < 0.01
                  ? "120px"
                  : `calc(${lerp(120, 100, introBoxExpand)}px + ${introBoxExpand * 100}vh)`,
              opacity:
                introBoxExpand > 0.02 && introLightPhase > 0.01
                  ? 1
                  : easeOutExpo(seg(introP, 0.02, 0.1)) * (1 - introDarkPhase),
            }}
          />

          {/* Dotted Guide Lines (Expand with easeOutExpo from center box outward) */}
          {introP < 0.64 && (
            <div className="absolute inset-0 pointer-events-none">
              <div
                className="absolute inset-x-0 border-t border-dashed"
                style={{
                  top: `calc(50% - ${lerp(60, 114, introBoxExpand)}px)`,
                  borderColor: introLightPhase > 0.5 ? "rgba(11,9,17,0.28)" : "rgba(255,255,255,0.24)",
                }}
              />
              <div
                className="absolute inset-x-0 border-t border-dashed"
                style={{
                  top: `calc(50% + ${lerp(60, 114, introBoxExpand)}px)`,
                  borderColor: introLightPhase > 0.5 ? "rgba(11,9,17,0.28)" : "rgba(255,255,255,0.24)",
                }}
              />
              <div
                className="absolute inset-y-0 border-l border-dashed"
                style={{
                  left: `calc(50% - ${lerp(52, 480, introBoxExpand)}px)`,
                  borderColor: introLightPhase > 0.5 ? "rgba(11,9,17,0.28)" : "rgba(255,255,255,0.24)",
                }}
              />
              <div
                className="absolute inset-y-0 border-l border-dashed"
                style={{
                  left: `calc(50% + ${lerp(52, 480, introBoxExpand)}px)`,
                  borderColor: introLightPhase > 0.5 ? "rgba(11,9,17,0.28)" : "rgba(255,255,255,0.24)",
                }}
              />
              {introBoxExpand < 0.45 && (
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="font-mono text-[10px] text-white/65 -mt-44 mb-36 whitespace-nowrap">
                    Text / Hero &mdash; Satoshi Black
                  </span>
                  <span className="font-mono text-[10px] text-white/65 mt-16 whitespace-nowrap">
                    W 104 &times; H 120
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Light Grid Overlay: True Dotted Outline -> 1-by-1 Letters From Below -> Boom Scale Down -> Rise */}
          {introLightPhase > 0.01 && (
            <div
              className="absolute inset-0 bg-grid-light flex items-center justify-center pointer-events-none"
              style={{ opacity: introLightPhase }}
            >
              <div
                className="relative flex flex-col items-center justify-center"
                style={{
                  transform: `translateY(${-introHelloRise * 150}px) scale(${introHelloBoom.toFixed(4)})`,
                }}
              >
                <span className="self-start font-mono text-[10px] text-black/55 mb-2">
                  Text / Hello &mdash; Satoshi Black
                </span>

                <div className="relative flex items-baseline gap-[0.02em] text-[18vw] sm:text-[15vw] md:text-[13vw] font-black uppercase tracking-[-0.04em] leading-[0.86]">
                  {["H", "E", "L", "L", "O"].map((ch, idx) => {
                    const letterStart = 0.34 + idx * 0.028;
                    const letterT = easeOutBack(seg(introP, letterStart, letterStart + 0.075));
                    return (
                      <span key={idx} className="relative inline-block overflow-hidden px-[0.01em]">
                        {/* True Dotted / Dashed SVG Outline behind each letter */}
                        <svg
                          viewBox="0 0 120 130"
                          className="w-[0.78em] h-[0.9em] overflow-visible"
                          aria-hidden="true"
                        >
                          <text
                            x="60"
                            y="112"
                            textAnchor="middle"
                            fill="none"
                            stroke="rgba(11,9,17,0.5)"
                            strokeWidth="2"
                            strokeDasharray="7 5"
                            strokeDashoffset={lerp(220, 0, introDottedDraw)}
                            className="font-black"
                            style={{ fontSize: "124px", fontWeight: 900 }}
                          >
                            {ch}
                          </text>
                        </svg>
                        {/* Solid Letter Rising 1-by-1 From Below to Fill the Dotted Outline */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center text-[#0B0911]"
                          style={{
                            transform: `translateY(${lerp(115, 0, letterT)}%)`,
                            opacity: seg(introP, letterStart, letterStart + 0.03),
                          }}
                        >
                          {ch}
                        </span>
                      </span>
                    );
                  })}

                  {/* Lavender Square Dot Rising Last */}
                  <span className="relative inline-block overflow-hidden ml-2">
                    <span
                      className="w-[0.16em] h-[0.16em] block border border-dashed border-black/45"
                      style={{ opacity: introDottedDraw }}
                    />
                    <span
                      className="absolute inset-0 bg-[#B4A1FB]"
                      style={{
                        transform: `translateY(${lerp(120, 0, easeOutBack(seg(introP, 0.47, 0.52)))}%)`,
                      }}
                    />
                  </span>
                </div>

                <span className="mt-4 px-2 py-0.5 bg-[#0B0911] text-[#EDECF1] font-mono text-[10px] font-bold tracking-wider">
                  W 969 &times; H 227
                </span>
              </div>
            </div>
          )}

          {/* Beat 4: Dark AI-FIRST Silhouette + Slow-to-Hyper-Fast Orbit + Side Stack Panels */}
          {introDarkPhase > 0.01 && (
            <div
              className="absolute inset-0 bg-grid-dark overflow-hidden"
              style={{ opacity: introDarkPhase, isolation: "isolate" }}
            >
              <div className="absolute top-[calc(var(--frame)+44px)] left-1/2 -translate-x-1/2 z-30 font-mono text-[10px] sm:text-xs tracking-[0.22em] uppercase text-white/80 whitespace-nowrap">
                SPEEDING UP WITH THE TOOLS
              </div>

              {/* Left Side Stack Rail */}
              <div
                className="hidden md:flex flex-col gap-3 absolute left-[var(--m)] top-1/2 -translate-y-1/2 z-30 pointer-events-none"
                style={{
                  opacity: introSidePanels,
                  transform: `translate(${(1 - introSidePanels) * -48}px, -50%)`,
                }}
              >
                <span className="font-mono text-[10px] text-white/55 tracking-wider">Stack / Main &mdash; 6 tools</span>
                {[
                  { id: "aws", label: "AWS BEDROCK", Icon: Cloud },
                  { id: "langgraph", label: "LANGGRAPH", Icon: Cpu },
                  { id: "nextjs", label: "NEXT.JS", Icon: Globe },
                ].map((tool, i) => (
                  <div
                    key={tool.id}
                    className={`w-28 h-28 p-3 flex flex-col items-center justify-between border bg-[#110E19]/90 ${
                      i === 0 ? "border-white/75" : "border-white/20"
                    }`}
                  >
                    <tool.Icon className="w-8 h-8 text-[#EDECF1] my-auto" />
                    <span className="font-mono text-[9px] tracking-[0.14em] text-white/75">{tool.label}</span>
                  </div>
                ))}
              </div>

              {/* Right Side Stack Rail */}
              <div
                className="hidden md:flex flex-col gap-3 absolute right-[var(--m)] top-1/2 -translate-y-1/2 z-30 pointer-events-none"
                style={{
                  opacity: introSidePanels,
                  transform: `translate(${(1 - introSidePanels) * 48}px, -50%)`,
                }}
              >
                <span className="font-mono text-[10px] text-white/55 tracking-wider text-right">Stack / Main</span>
                {[
                  { id: "kotlin", label: "KOTLIN", Icon: Terminal },
                  { id: "react", label: "REACT", Icon: Layers },
                  { id: "docker", label: "DOCKER", Icon: Boxes },
                ].map((tool) => (
                  <div
                    key={tool.id}
                    className="w-28 h-28 p-3 flex flex-col items-center justify-between border border-white/20 bg-[#110E19]/90"
                  >
                    <tool.Icon className="w-8 h-8 text-[#EDECF1] my-auto" />
                    <span className="font-mono text-[9px] tracking-[0.14em] text-white/75">{tool.label}</span>
                  </div>
                ))}
              </div>

              {/* Back-Half Orbiting Cards (Very slow start -> sudden hyper-fast acceleration) */}
              <div className="absolute inset-0 pointer-events-none z-[5]" style={{ perspective: "1100px" }}>
                {TOOL_CARDS.map((card) => {
                  const theta = card.baseAngle + introOrbitAngle;
                  const z = Math.cos(theta);
                  if (z >= 0) return null;
                  const x = Math.sin(theta) * (isMobile ? 38 : 30);
                  const y = -6 - Math.sin(theta) * 5 + z * 6;
                  const depthNorm = (z + 1) / 2;
                  const IconComp = TOOL_ICON_MAP[card.id] || Code2;
                  return (
                    <div
                      key={`intro-back-${card.id}`}
                      style={{
                        left: `${(50 + x).toFixed(2)}%`,
                        top: `${(46 + y).toFixed(2)}%`,
                        opacity: lerp(0.2, 0.85, depthNorm),
                        transform: `translate(-50%, -50%) scale(${(lerp(0.55, 0.95, depthNorm) * (isMobile ? 0.8 : 1)).toFixed(3)}) rotateY(${(-Math.sin(theta) * 38).toFixed(2)}deg)`,
                      }}
                      className="absolute w-[clamp(66px,6.8vw,106px)] aspect-square p-2 flex flex-col items-center justify-center bg-[#110E19]/90 border border-white/20"
                    >
                      <IconComp className="w-7 h-7 md:w-9 md:h-9 text-[#EDECF1]" />
                    </div>
                  );
                })}
              </div>

              {/* Rising Light Silhouette */}
              <div
                className="absolute bottom-0 left-1/2 z-[8] pointer-events-none"
                style={{
                  width: isMobile ? "115vw" : "60vw",
                  minWidth: "380px",
                  aspectRatio: "2418 / 2402",
                  transform: `translate(-50%, ${lerp(105, 14, introSilRise)}%)`,
                }}
              >
                <div className="w-full h-full bg-[#E8E6F0] silhouette-mask" />
              </div>

              {/* Front-Half Orbiting Cards (Very slow start -> sudden hyper-fast acceleration) */}
              <div className="absolute inset-0 pointer-events-none z-[10]" style={{ perspective: "1100px" }}>
                {TOOL_CARDS.map((card) => {
                  const theta = card.baseAngle + introOrbitAngle;
                  const z = Math.cos(theta);
                  if (z < 0) return null;
                  const x = Math.sin(theta) * (isMobile ? 38 : 30);
                  const y = -6 - Math.sin(theta) * 5 + z * 6;
                  const depthNorm = (z + 1) / 2;
                  const IconComp = TOOL_ICON_MAP[card.id] || Code2;
                  return (
                    <div
                      key={`intro-front-${card.id}`}
                      style={{
                        left: `${(50 + x).toFixed(2)}%`,
                        top: `${(46 + y).toFixed(2)}%`,
                        opacity: lerp(0.75, 1, depthNorm),
                        transform: `translate(-50%, -50%) scale(${(lerp(0.75, 1.05, depthNorm) * (isMobile ? 0.8 : 1)).toFixed(3)}) rotateY(${(-Math.sin(theta) * 38).toFixed(2)}deg)`,
                      }}
                      className="absolute w-[clamp(66px,6.8vw,106px)] aspect-square p-2 flex flex-col items-center justify-center bg-[#110E19]/95 border border-white/30 shadow-2xl"
                    >
                      <IconComp className="w-7 h-7 md:w-9 md:h-9 text-[#EDECF1]" />
                    </div>
                  );
                })}
              </div>

              {/* Giant AI-FIRST Typography */}
              <div
                className="absolute inset-x-0 bottom-[16vh] z-[12] flex items-center justify-center pointer-events-none px-4"
                style={{ mixBlendMode: "difference" }}
              >
                <h2 className="text-[13vw] md:text-[10.8vw] font-black uppercase tracking-[-0.04em] leading-[0.88] text-[#EDECF1] whitespace-nowrap">
                  AI-FIRST
                </h2>
              </div>
            </div>
          )}

          {/* Intro Top HUD + Skip Intro Button */}
          <div className="fixed top-[calc(var(--frame)+20px)] left-[var(--m)] right-[var(--m)] z-[75] flex items-center justify-between font-mono text-[10px] sm:text-xs tracking-[0.14em] uppercase mix-blend-difference text-white">
            <span>MJ-2026 / PORTFOLIO V1.0</span>
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline">
                {introDarkPhase > 0.5 ? "06 / 08 — TOOLKIT" : "01 / 08 — HELLO"}
              </span>
              <button
                type="button"
                onClick={() => {
                  setIntroP(1);
                  setIntroDone(true);
                }}
                className="px-3 py-1.5 border border-white/45 hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                SKIP INTRO &rarr;
              </button>
            </div>
          </div>

          {/* Intro Bottom HUD Timecode */}
          <div className="fixed bottom-[calc(var(--frame)+16px)] left-[var(--m)] right-[var(--m)] z-[75] pointer-events-none mix-blend-difference text-white">
            <div className="flex items-center justify-between font-mono text-[10px] sm:text-xs tracking-[0.12em] mb-2 opacity-75">
              <span className="tabular-nums">{introTimecode}</span>
              <span>BOM 19.07N 72.87E</span>
            </div>
            <div className="w-full h-[1px] bg-white/25 relative">
              <div
                className="absolute left-0 top-0 h-[1.5px] bg-[#B4A1FB]"
                style={{ width: `${Math.max(4, introP * 100)}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* FIXED HUD FRAME & NAVIGATION */}
      <div className="fixed inset-0 pointer-events-none z-40">
        <div
          className={`absolute inset-[var(--frame)] border transition-colors duration-300 ${
            isLightHud ? "border-black/15" : "border-white/10"
          }`}
        />
        <div
          className={`absolute top-[var(--frame)] left-[var(--frame)] right-[var(--frame)] h-2 ${
            isLightHud ? "ruler-top-light" : "ruler-top"
          }`}
        />
        <div
          className={`absolute top-[var(--frame)] left-[var(--frame)] bottom-[var(--frame)] w-2 ${
            isLightHud ? "ruler-left-light" : "ruler-left"
          }`}
        />
        <span className={`absolute top-[calc(var(--frame)+22px)] left-[calc(var(--frame)+22px)] font-mono text-xs leading-none opacity-45 ${isLightHud ? "text-black" : "text-white"}`}>+</span>
        <span className={`absolute top-[calc(var(--frame)+22px)] right-[calc(var(--frame)+22px)] font-mono text-xs leading-none opacity-45 ${isLightHud ? "text-black" : "text-white"}`}>+</span>
        <span className={`absolute bottom-[calc(var(--frame)+22px)] left-[calc(var(--frame)+22px)] font-mono text-xs leading-none opacity-45 ${isLightHud ? "text-black" : "text-white"}`}>+</span>
        <span className={`absolute bottom-[calc(var(--frame)+22px)] right-[calc(var(--frame)+22px)] font-mono text-xs leading-none opacity-45 ${isLightHud ? "text-black" : "text-white"}`}>+</span>
      </div>

      {/* LEFT SIDE NAVIGATION RAIL (Modeled after hehemohit.vercel.app) */}
      <aside
        aria-label="Side navigation"
        className={`hidden lg:flex fixed left-0 top-0 bottom-0 w-16 z-50 flex-col items-center pt-8 pb-16 border-r backdrop-blur-md transition-colors duration-500 ${
          isLightHud
            ? "bg-white/80 border-black/10 text-[#0B0911]"
            : "bg-black/75 border-white/10 text-[#EDECF1]"
        }`}
      >
        {/* Top rotated active section label + live status LED */}
        <div className="flex-none flex flex-col items-center gap-3 mb-8">
          <span
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              isLightHud
                ? "bg-[#6D4AFF] shadow-[0_0_10px_rgba(109,74,255,0.9)]"
                : "bg-[#B4A1FB] shadow-[0_0_10px_rgba(180,161,251,0.95)]"
            }`}
          />
          <div
            className="flex items-center justify-center overflow-hidden"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", height: "110px" }}
          >
            <span
              className={`font-mono text-[10px] font-bold tracking-[0.42em] uppercase whitespace-nowrap transition-colors duration-300 ${
                isLightHud ? "text-[#0B0911]" : "text-[#EDECF1]"
              }`}
            >
              {activeSection}
            </span>
          </div>
        </div>

        {/* Center dot navigation stack */}
        <nav className="flex-1 flex flex-col items-center justify-center gap-3.5 w-full">
          {[
            { label: "HOME", type: "stage" as const, progress: 0 },
            { label: "AI ENGINEER", type: "stage" as const, progress: 0.85 },
            { label: "PROJECTS", type: "section" as const, id: "work", tag: "04 // PROJECTS" },
            { label: "EXPERIENCE", type: "section" as const, id: "experience", tag: "05 // EXPERIENCE" },
            { label: "SKILLS", type: "section" as const, id: "services", tag: "06 // TECHNICAL STACK" },
            { label: "ABOUT", type: "section" as const, id: "about", tag: "07 // EDUCATION & LEADERSHIP" },
            { label: "CONTACT", type: "section" as const, id: "contact", tag: "08 // CONTACT" },
          ].map((item) => {
            const isActive = activeSection === item.label;
            return (
              <button
                key={item.label}
                type="button"
                aria-label={item.label}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => {
                  if (item.type === "stage") {
                    playSound(500);
                    scrollToStageProgress(item.progress);
                  } else {
                    navigateWithSegway(e, item.id, item.tag);
                  }
                }}
                className="group relative flex items-center justify-center w-full h-9 cursor-pointer"
              >
                {/* Right-edge illuminated bar for active section */}
                <span
                  className={`absolute right-0 w-[2.5px] rounded-l-full transition-all duration-300 ${
                    isActive
                      ? isLightHud
                        ? "h-5 bg-[#6D4AFF] shadow-[0_0_8px_rgba(109,74,255,0.75)] opacity-100"
                        : "h-5 bg-[#B4A1FB] shadow-[0_0_10px_rgba(180,161,251,0.9)] opacity-100"
                      : "h-0 opacity-0"
                  }`}
                />

                {/* Outer ambient light halo when active */}
                <span
                  className={`absolute w-6 h-6 rounded-full transition-all duration-300 ${
                    isActive
                      ? isLightHud
                        ? "scale-100 opacity-100 bg-[#6D4AFF]/15 border border-[#6D4AFF]/50"
                        : "scale-100 opacity-100 bg-[#B4A1FB]/20 border border-[#B4A1FB]/60"
                      : "scale-50 opacity-0 border border-transparent"
                  }`}
                />

                {/* Center LED dot */}
                <span
                  className={`relative rounded-full transition-all duration-300 ${
                    isActive
                      ? isLightHud
                        ? "w-2.5 h-2.5 bg-[#6D4AFF] shadow-[0_0_12px_rgba(109,74,255,0.95),0_0_24px_rgba(109,74,255,0.5)]"
                        : "w-2.5 h-2.5 bg-[#B4A1FB] shadow-[0_0_14px_rgba(180,161,251,1),0_0_26px_rgba(180,161,251,0.6)]"
                      : isLightHud
                      ? "w-1.5 h-1.5 bg-black/25 group-hover:bg-black/75 group-hover:scale-125"
                      : "w-1.5 h-1.5 bg-white/25 group-hover:bg-white/80 group-hover:scale-125"
                  }`}
                />

                <span
                  className={`pointer-events-none absolute left-full ml-3 font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 ${
                    isActive
                      ? isLightHud
                        ? "bg-[#6D4AFF] text-white"
                        : "bg-[#B4A1FB] text-[#0B0911]"
                      : isLightHud
                      ? "bg-black text-white"
                      : "bg-[#EDECF1] text-[#0B0911]"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom quick profile links */}
        <div className="flex flex-col items-center gap-4">
          <a
            href="https://github.com/hehemohit"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="group relative flex items-center justify-center w-9 h-9 opacity-70 hover:opacity-100 transition-opacity"
          >
            <Github className="w-5 h-5" />
            <span
              className={`pointer-events-none absolute left-full ml-3 font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 ${
                isLightHud ? "bg-black text-white" : "bg-[#EDECF1] text-[#0B0911]"
              }`}
            >
              GITHUB
            </span>
          </a>
          <a
            href="https://www.linkedin.com/in/mohit-jangid-a54762346/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="group relative flex items-center justify-center w-9 h-9 opacity-70 hover:opacity-100 transition-opacity"
          >
            <Linkedin className="w-5 h-5" />
            <span
              className={`pointer-events-none absolute left-full ml-3 font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 ${
                isLightHud ? "bg-black text-white" : "bg-[#EDECF1] text-[#0B0911]"
              }`}
            >
              LINKEDIN
            </span>
          </a>
          <a
            href="https://drive.google.com/file/d/1TDBcqDduiIlJQHeEDacC26IsZyi0A4qT/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            aria-label="Resume"
            className="group relative flex items-center justify-center w-9 h-9 opacity-70 hover:opacity-100 transition-opacity"
          >
            <FileText className="w-5 h-5" />
            <span
              className={`pointer-events-none absolute left-full ml-3 font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 ${
                isLightHud ? "bg-black text-white" : "bg-[#EDECF1] text-[#0B0911]"
              }`}
            >
              RESUME
            </span>
          </a>
        </div>
      </aside>

      {/* TOP CHROME SCRIM (Only over scrolled lower sections when nav slides down, never washing out hero head) */}
      <div
        aria-hidden="true"
        className={`fixed top-0 left-0 right-0 h-28 z-40 pointer-events-none transition-opacity duration-500 ${
          navVisible && workEntered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: "linear-gradient(to bottom, #FFFFFF 0%, rgba(255,255,255,0.92) 45%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* TOP NAVIGATION (Hides on scroll down, slides smoothly down from top on scroll up) */}
      <header
        className={`fixed top-[calc(var(--frame)+20px)] left-[var(--m)] right-[var(--m)] flex items-center justify-between z-50 text-white mix-blend-difference transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          navVisible ? "translate-y-0 opacity-100" : "-translate-y-[160%] opacity-0 pointer-events-none"
        }`}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToStageProgress(0);
            playSound(520);
          }}
          className="flex items-baseline cursor-pointer group"
        >
          <span className="text-xl md:text-2xl font-black tracking-tighter">MJ</span>
          <span className="w-1.5 h-1.5 ml-0.5 mb-0.5 bg-white transition-transform group-hover:scale-125" />
        </a>

        <div className="flex items-center gap-6 md:gap-8 text-[clamp(12.5px,0.92vw,15.5px)] font-mono font-medium tracking-[0.1em] uppercase">
          <nav className="hidden md:flex items-center gap-7 opacity-90">
            {[
              { id: "work", label: "Projects", tag: "04 // PROJECTS", dims: "58 × 32" },
              { id: "experience", label: "Experience", tag: "05 // EXPERIENCE", dims: "74 × 32" },
              { id: "services", label: "Skills", tag: "06 // TECHNICAL STACK", dims: "48 × 32" },
              { id: "about", label: "About", tag: "07 // EDUCATION & LEADERSHIP", dims: "46 × 32" },
              { id: "contact", label: "Contact", tag: "08 // CONTACT", dims: "62 × 32" },
            ].map((nav) => (
              <a
                key={nav.id}
                href={`#${nav.id}`}
                onClick={(e) => navigateWithSegway(e, nav.id, nav.tag)}
                className="group relative px-1.5 py-1 hover:text-[#B4A1FB] transition-colors"
              >
                <span className="pointer-events-none absolute -inset-0.5 border border-current/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="pointer-events-none absolute -top-1 -left-1 w-1 h-1 bg-[#0C0815] border border-current opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="pointer-events-none absolute -top-1 -right-1 w-1 h-1 bg-[#0C0815] border border-current opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="pointer-events-none absolute -bottom-1 -left-1 w-1 h-1 bg-[#0C0815] border border-current opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="pointer-events-none absolute -bottom-1 -right-1 w-1 h-1 bg-[#0C0815] border border-current opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 bg-[#EDECF1] text-[#0B0911] font-mono text-[8px] font-bold px-1 py-0.5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  {nav.dims}
                </span>
                {nav.label}
              </a>
            ))}
          </nav>

          <a
            href="https://github.com/hehemohit"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 opacity-85 hover:opacity-100 hover:text-[#B4A1FB] transition-colors cursor-pointer"
          >
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>GitHub</span>
          </a>

          <button
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className={`flex items-center gap-2 transition-colors cursor-pointer ${
              soundEnabled ? "text-[#B4A1FB]" : "opacity-65 hover:opacity-100"
            }`}
          >
            <span className="flex items-end gap-[2px] h-2.5">
              <span className={`w-[2px] bg-current ${soundEnabled ? "h-2.5 animate-pulse" : "h-[3px]"}`} />
              <span className={`w-[2px] bg-current ${soundEnabled ? "h-1.5 animate-bounce" : "h-[3px]"}`} />
              <span className={`w-[2px] bg-current ${soundEnabled ? "h-2.5 animate-pulse" : "h-[3px]"}`} />
              <span className={`w-[2px] bg-current ${soundEnabled ? "h-1 animate-bounce" : "h-[3px]"}`} />
            </span>
            <span className="hidden sm:inline">{soundEnabled ? "Sound On" : "Sound Off"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
            className="md:hidden flex items-center justify-center p-1.5 border border-white/40 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* MOBILE NAVIGATION DRAWER (Animated slide + staggered items) */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`md:hidden fixed inset-0 z-50 bg-[#0C0815]/95 backdrop-blur-xl text-[#EDECF1] flex flex-col justify-between p-6 pt-20 pb-10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close Menu"
          className="absolute top-6 right-6 p-2 border border-white/25 text-white cursor-pointer hover:bg-white hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2">
          <p className="font-mono text-[10px] tracking-[0.28em] text-white/45 uppercase mb-4">
            NAVIGATION // {activeSection}
          </p>
          <nav className="flex flex-col gap-3">
            {[
              { label: "HOME", type: "stage" as const, progress: 0 },
              { label: "AI ENGINEER", type: "stage" as const, progress: 0.85 },
              { label: "PROJECTS", type: "section" as const, id: "work", tag: "04 // PROJECTS" },
              { label: "EXPERIENCE", type: "section" as const, id: "experience", tag: "05 // EXPERIENCE" },
              { label: "SKILLS", type: "section" as const, id: "services", tag: "06 // TECHNICAL STACK" },
              { label: "ABOUT", type: "section" as const, id: "about", tag: "07 // EDUCATION & LEADERSHIP" },
              { label: "CONTACT", type: "section" as const, id: "contact", tag: "08 // CONTACT" },
            ].map((item, idx) => {
              const isActive = activeSection === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  style={{
                    transitionDelay: mobileMenuOpen ? `${70 + idx * 45}ms` : "0ms",
                  }}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    if (item.type === "stage") {
                      playSound(500);
                      scrollToStageProgress(item.progress);
                    } else {
                      navigateWithSegway(e, item.id, item.tag);
                    }
                  }}
                  className={`flex items-center justify-between py-2.5 border-b border-white/10 text-left font-black text-2xl uppercase tracking-tight cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  } ${isActive ? "text-[#B4A1FB]" : "text-white"}`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-white/45">0{idx + 1}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div
          style={{ transitionDelay: mobileMenuOpen ? "380ms" : "0ms" }}
          className={`flex items-center justify-between pt-6 border-t border-white/15 font-mono text-xs tracking-[0.14em] transition-all duration-500 ${
            mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <a href="https://github.com/hehemohit" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
            <Github className="w-4 h-4" />
            <span>GITHUB</span>
          </a>
          <a href="https://www.linkedin.com/in/mohit-jangid-a54762346/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
            <Linkedin className="w-4 h-4" />
            <span>LINKEDIN</span>
          </a>
          <a href="https://drive.google.com/file/d/1TDBcqDduiIlJQHeEDacC26IsZyi0A4qT/view?usp=sharing" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
            <FileText className="w-4 h-4" />
            <span>RESUME</span>
          </a>
        </div>
      </div>

      {/* STEPPED STAIRCASE SEGWAY WIPE (Persistent columns for smooth enter -> exit transitions) */}
      <div
        className={`fixed inset-0 z-[100] pointer-events-none overflow-hidden flex ${
          wipePhase === "idle" ? "invisible" : "visible"
        }`}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className={`h-full ${wipeDark ? "bg-[#0C0815]" : "bg-[#EDECF1]"}`}
            style={{
              width: "10.2vw",
              marginLeft: i === 0 ? "0" : "-0.2vw",
              transform:
                wipePhase === "idle"
                  ? "translateY(100%)"
                  : wipePhase === "enter"
                  ? "translateY(0%)"
                  : "translateY(-100%)",
              transition:
                wipePhase === "idle"
                  ? "none"
                  : `transform 340ms cubic-bezier(0.77, 0, 0.175, 1) ${i * 28}ms`,
            }}
          />
        ))}
      </div>

      {/* HUD SEGWAY INDICATOR (Triggers on Nav Menu Clicks) */}
      {segwayLabel && (
        <div className="fixed top-[calc(var(--frame)+22px)] left-1/2 -translate-x-1/2 z-50 pointer-events-none">
          <div className="bg-[#0B0911]/90 text-[#EDECF1] border border-[#B4A1FB]/60 px-4 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase flex items-center gap-2.5 shadow-[0_8px_30px_rgba(180,161,251,0.25)] backdrop-blur-md">
            <span className="w-1.5 h-1.5 bg-[#B4A1FB] animate-ping" />
            <span>SEGWAY // {segwayLabel}</span>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* SCROLL-DRIVEN PINNED HERO STAGE                                       */}
      {/* ===================================================================== */}
      <section ref={stageRef} id="top" className="relative z-10 h-[420vh] w-full">
        <div
          className="sticky top-0 h-screen w-full overflow-hidden touch-pan-y"
          onTouchStart={(e) => {
            const touch = e.touches[0];
            if (!touch) return;
            haloTouchRef.current = {
              active: true,
              startX: touch.clientX,
              startY: touch.clientY,
              lastX: touch.clientX,
              lastTime: performance.now(),
              axis: null,
              velocity: 0,
            };
          }}
          onTouchMove={(e) => {
            const state = haloTouchRef.current;
            const touch = e.touches[0];
            if (!state.active || !touch) return;

            const x = touch.clientX;
            const y = touch.clientY;
            const totalDx = x - state.startX;
            const totalDy = y - state.startY;

            if (!state.axis) {
              if (Math.abs(totalDx) < 6 && Math.abs(totalDy) < 6) return;
              state.axis = Math.abs(totalDx) >= Math.abs(totalDy) ? "x" : "y";
            }

            if (state.axis === "y") return;

            const now = performance.now();
            const dx = x - state.lastX;
            const dt = Math.max(0.008, (now - state.lastTime) / 1000);
            const deltaAngle = dx * 0.011;

            setOrbitAngle((prev) => prev + deltaAngle);
            const instantVel = deltaAngle / dt;
            state.velocity = Math.max(-7, Math.min(7, state.velocity * 0.4 + instantVel * 0.6));
            wheelVelRef.current = state.velocity;

            state.lastX = x;
            state.lastTime = now;
          }}
          onTouchEnd={() => {
            const state = haloTouchRef.current;
            if (state.axis === "x" && Math.abs(state.velocity) > 0.25) {
              wheelVelRef.current = state.velocity;
            }
            haloTouchRef.current.active = false;
            haloTouchRef.current.axis = null;
          }}
          onTouchCancel={() => {
            haloTouchRef.current.active = false;
            haloTouchRef.current.axis = null;
          }}
        >
          {/* LAYER 1: LIGHT LANDING STAGE (I'M MOHIT JANGID -> NEXT GEN ENGINEER) */}
          <div className="absolute inset-0 bg-grid-light overflow-hidden">
            {/* Sub-nav row */}
            <div
              className="absolute top-[calc(var(--frame)+78px)] left-[var(--m)] z-30 hidden md:flex items-center gap-10 text-[clamp(12.5px,0.92vw,15.5px)] font-mono font-medium tracking-[0.1em] uppercase"
              style={{ opacity: 1 - toCreative * 1.4 }}
            >
              <button
                onClick={() => scrollToStageProgress(0)}
                className={`relative px-2.5 py-1 cursor-pointer transition-colors ${
                  scrollP < 0.25 ? "text-[#0B0911]" : "text-black/45 hover:text-black/90"
                }`}
              >
                {scrollP < 0.25 && (
                  <>
                    <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-black/70" />
                    <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-black/70" />
                    <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-black/70" />
                    <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-black/70" />
                  </>
                )}
                / AI Systems
              </button>
              <button
                onClick={() => scrollToStageProgress(0.38)}
                className="cursor-pointer text-black/45 hover:text-black/90 transition-colors"
              >
                / Full-Stack
              </button>
              <button
                onClick={() => scrollToStageProgress(0.82)}
                className="cursor-pointer text-black/45 hover:text-black/90 transition-colors"
              >
                / Agentic AI
              </button>
            </div>

            {/* BACK-HALF ORBITING CARDS (z < 0, pass behind silhouette head) */}
            {mounted && (
            <div
              className="absolute inset-0 pointer-events-none z-[5]"
              style={{
                perspective: "1100px",
                opacity: isMobile
                  ? Number((1 - smoothstep(0.14, 0.26, scrollP)).toFixed(4))
                  : Number((1 - smoothstep(0.48, 0.65, scrollP)).toFixed(4)),
                transform: isMobile ? `translateY(${(-smoothstep(0.14, 0.26, scrollP) * 28).toFixed(1)}px)` : undefined,
              }}
            >
              {TOOL_CARDS.map((card) => {
                const theta = card.baseAngle + orbitAngle + scrollP * 3.2;
                const z = Math.cos(theta);
                if (z >= 0) return null;

                const radiusX = lerp(isMobile ? 38 : 30, isMobile ? 28 : 16.5, toCreative);
                const yCenter = lerp(isMobile ? -19 : -24, isMobile ? -8 : 12, toCreative);
                const orbitCenterX = isMobile ? 50 + silShiftX : 50 + silShiftX;
                const x = Math.sin(theta) * radiusX;
                const y = yCenter - Math.sin(theta) * (isMobile ? 6.5 : 5.5) + z * (isMobile ? 6.5 : 5.5) + card.yOffset * 0.45;
                const depthNorm = (z + 1) / 2;
                const backT = Math.min(1, Math.max(0, -z)); // 0 at sides -> 1 at deepest point behind head
                const scale = lerp(0.54, 1.02, depthNorm) * lerp(1, 0.56, toCreative) * (isMobile ? 0.78 : 1);
                const rotY = -Math.sin(theta) * 38;
                const rotX = -z * 6;
                const rotZ = Math.sin(theta) * 4;
                const offsetX = mousePos.normX * 14 * depthNorm;
                const offsetY = mousePos.normY * 9 * depthNorm;
                const backOpacity = lerp(0.82, 0.1, Math.pow(backT, 0.75));
                const backBlur = backT * 4.5;

                return (
                  <div
                    key={`back-${card.id}`}
                    style={{
                      left: `calc(${(orbitCenterX + x).toFixed(3)}% + ${offsetX.toFixed(1)}px)`,
                      top: `calc(${(50 + y).toFixed(3)}% + ${offsetY.toFixed(1)}px)`,
                      opacity: Number(backOpacity.toFixed(4)),
                      filter: `blur(${backBlur.toFixed(2)}px)`,
                      zIndex: Math.round(depthNorm * 10),
                      transform: `translate(-50%, -50%) scale(${scale.toFixed(4)}) rotateY(${
                        (rotY + mousePos.normX * 6).toFixed(3)
                      }deg) rotateX(${(rotX - mousePos.normY * 4).toFixed(3)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
                    }}
                    className="absolute w-[clamp(62px,7vw,118px)] aspect-square p-1.5 md:p-2 flex flex-col justify-between bg-[#110E19]/95 border border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
                  >
                    <div className="flex items-center justify-between text-[8px] font-mono text-white/45">
                      <span className="hidden md:inline">{card.fig}</span>
                      <span className="w-1.5 h-1.5 bg-[#B4A1FB] ml-auto md:ml-0" />
                    </div>
                    <div className="flex items-center justify-center my-auto text-[#EDECF1]">
                      {(() => {
                        const IconComp = TOOL_ICON_MAP[card.id] || Code2;
                        return <IconComp className="w-6 h-6 md:w-9 md:h-9 text-[#EDECF1]" />;
                      })()}
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="text-[9px] md:text-[11px] font-bold tracking-tight text-[#EDECF1] w-full text-center truncate">
                        {card.name}
                      </span>
                      <span className="hidden md:inline text-[8px] font-mono text-white/40 shrink-0">{card.index}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            )}

            {/* SILHOUETTE (z-[8]) — sits in front of back-half cards (z-[5]) and leaves bg-grid-light visible around head */}
            <div
              className="absolute bottom-0 left-1/2 z-[8] pointer-events-none"
              style={{
                width: isMobile ? "135vw" : "63vw",
                minWidth: isMobile ? "460px" : "460px",
                aspectRatio: "2418 / 2402",
                transform: `translate(calc(-50% + ${silShiftX}vw), ${silShiftY}%) scale(${silScale}) translate(${mousePos.normX * -14}px, ${mousePos.normY * -6}px)`,
              }}
            >
              <div className="w-full h-full bg-[#0B0911] silhouette-mask" />
              {glitchSeed > 0 &&
                [
                  { top: 18, bot: 74, shift: -32 },
                  { top: 28, bot: 64, shift: 44 },
                  { top: 38, bot: 54, shift: -26 },
                  { top: 48, bot: 42, shift: 38 },
                  { top: 58, bot: 32, shift: -40 },
                  { top: 70, bot: 18, shift: 24 },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    className="absolute inset-0 bg-[#0B0911] silhouette-mask"
                    style={{
                      clipPath: `inset(${s.top}% 0 ${s.bot}% 0)`,
                      transform: `translateX(${s.shift * (idx % 2 === 0 ? 1 : -1) * (0.6 + (glitchSeed % 0.8))}px)`,
                    }}
                  />
                ))}
            </div>

            {/* GIANT TYPOGRAPHY (z-[12] with mix-blend-mode: difference directly on Layer 1 so it blends with bg-grid-light AND silhouette!) */}
            <div
              className="absolute inset-0 z-[12] flex items-center justify-center pointer-events-none px-[12vw]"
              style={{ mixBlendMode: "difference" }}
            >
              {identityOpacity > 0.01 && (
                <div
                  className="absolute inset-x-[12vw] text-center"
                  style={{
                    opacity: identityOpacity,
                    transform: `translateY(${lerp(0, -30, toCreative)}px)`,
                  }}
                >
                  <h1 className="text-[9.6vw] font-black uppercase tracking-[-0.04em] leading-[0.88] text-[#EDECF1] whitespace-nowrap">
                    MOHIT JANGID
                  </h1>
                  {glitchSeed > 0 && (
                    <h1
                      aria-hidden="true"
                      className="absolute inset-0 text-[9.6vw] font-black uppercase tracking-[-0.04em] leading-[0.88] text-[#EDECF1] whitespace-nowrap"
                      style={{
                        clipPath: "inset(25% 0 42% 0)",
                        transform: `translateX(${(glitchSeed > 0.5 ? 1 : -1) * 24}px)`,
                      }}
                    >
                      MOHIT JANGID
                    </h1>
                  )}
                </div>
              )}

              {creativeOpacity > 0.01 && (
                <div
                  className="absolute inset-x-[5vw]"
                  style={{
                    opacity: creativeOpacity,
                    transform: `translateY(${lerp(20, -18, toCreative)}px)`,
                  }}
                >
                  <h1 className="text-[11.2vw] font-black uppercase tracking-[-0.04em] leading-[0.86] text-[#EDECF1]">
                    <div className="text-left">NEXT GEN</div>
                    <div className="text-left pl-[11vw]">ENGINEER</div>
                  </h1>
                </div>
              )}
            </div>

            {/* Crop Brackets + I'M + [ 02 / MOHIT JANGID ] */}
            {identityOpacity > 0.01 && (
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none px-[12vw] z-20"
                style={{ opacity: identityOpacity }}
              >
                <div className="relative w-full">
                  <div className="absolute -top-7 md:-top-9 left-[0.5vw] text-lg md:text-2xl font-black tracking-tight text-[#0B0911]">
                    I&apos;M
                  </div>
                  <div className="text-[9.6vw] font-black leading-[0.88] opacity-0 select-none">MOHIT JANGID</div>
                  <span className="absolute -top-2 -left-2 w-2.5 h-2.5 border-t border-l border-black/35" />
                  <span className="absolute -top-2 -right-2 w-2.5 h-2.5 border-t border-r border-black/35" />
                  <span className="absolute -bottom-2 -left-2 w-2.5 h-2.5 border-b border-l border-black/35" />
                  <span className="absolute -bottom-2 -right-2 w-2.5 h-2.5 border-b border-r border-black/35" />
                  <div className="absolute -bottom-7 left-[0.5vw] text-[9px] font-mono tracking-[0.14em] text-black/50 uppercase">
                    [ 02 / MOHIT JANGID ]
                  </div>
                </div>
              </div>
            )}

            {/* FRONT-HALF ORBITING CARDS (z-[10]: in front of silhouette z-[8], behind giant text z-[12]) */}
            {mounted && (
            <div
              className="absolute inset-0 pointer-events-none z-[10]"
              style={{
                perspective: "1100px",
                opacity: isMobile
                  ? Number((1 - smoothstep(0.14, 0.26, scrollP)).toFixed(4))
                  : Number((1 - smoothstep(0.48, 0.65, scrollP)).toFixed(4)),
                transform: isMobile ? `translateY(${(-smoothstep(0.14, 0.26, scrollP) * 28).toFixed(1)}px)` : undefined,
              }}
            >
              {TOOL_CARDS.map((card) => {
                const theta = card.baseAngle + orbitAngle + scrollP * 3.2;
                const z = Math.cos(theta);
                if (z < 0) return null;

                const radiusX = lerp(isMobile ? 38 : 30, isMobile ? 28 : 16.5, toCreative);
                const yCenter = lerp(isMobile ? -19 : -24, isMobile ? -8 : 12, toCreative);
                const orbitCenterX = isMobile ? 50 + silShiftX : 50 + silShiftX;
                const x = Math.sin(theta) * radiusX;
                const y = yCenter - Math.sin(theta) * (isMobile ? 6.5 : 5.5) + z * (isMobile ? 6.5 : 5.5) + card.yOffset * 0.45;
                const depthNorm = (z + 1) / 2;
                const isHovered = hoveredTool === card.id;
                const scale = lerp(0.54, 1.04, depthNorm) * lerp(1, 0.56, toCreative) * (isMobile ? 0.78 : 1);
                const rotY = -Math.sin(theta) * 38;
                const rotX = -z * 6;
                const rotZ = Math.sin(theta) * 4;
                const offsetX = mousePos.normX * 22 * depthNorm;
                const offsetY = mousePos.normY * 14 * depthNorm;

                return (
                  <div
                    key={`front-${card.id}`}
                    onMouseEnter={() => {
                      setHoveredTool(card.id);
                      playSound(580, "sine", 0.05);
                    }}
                    onMouseLeave={() => setHoveredTool(null)}
                    style={{
                      left: `calc(${(orbitCenterX + x).toFixed(3)}% + ${offsetX.toFixed(1)}px)`,
                      top: `calc(${(50 + y).toFixed(3)}% + ${offsetY.toFixed(1)}px)`,
                      opacity: isHovered ? 1 : Number(lerp(0.75, 1, depthNorm).toFixed(4)),
                      zIndex: isHovered ? 50 : Math.round(depthNorm * 20),
                      transform: `translate(-50%, -50%) scale(${scale.toFixed(4)}) rotateY(${
                        (rotY + mousePos.normX * 8).toFixed(3)
                      }deg) rotateX(${(rotX - mousePos.normY * 6).toFixed(3)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
                    }}
                    className={`pointer-events-auto absolute w-[clamp(62px,7vw,118px)] aspect-square p-1.5 md:p-2 flex flex-col justify-between cursor-pointer border transition-colors duration-200 ${
                      isHovered
                        ? "bg-[#171226] border-[#EDECF1]/80 shadow-[0_18px_45px_rgba(0,0,0,0.7)]"
                        : "bg-[#110E19]/95 border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
                    }`}
                  >
                    {isHovered && (
                      <>
                        <div className="absolute -inset-1.5 border border-white/60 pointer-events-none" />
                        <span className="absolute -top-2 -left-2 w-1.5 h-1.5 bg-[#0C0815] border border-white pointer-events-none" />
                        <span className="absolute -top-2 -right-2 w-1.5 h-1.5 bg-[#0C0815] border border-white pointer-events-none" />
                        <span className="absolute -bottom-2 -left-2 w-1.5 h-1.5 bg-[#0C0815] border border-white pointer-events-none" />
                        <span className="absolute -bottom-2 -right-2 w-1.5 h-1.5 bg-[#0C0815] border border-white pointer-events-none" />
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#EDECF1] text-[#0B0911] font-mono text-[8px] font-bold px-1.5 py-0.5 whitespace-nowrap pointer-events-none">
                          157 &times; 170
                        </span>
                      </>
                    )}

                    <div className="flex items-center justify-between text-[8px] font-mono text-white/45">
                      <span className="hidden md:inline">{card.fig}</span>
                      <span className="w-1.5 h-1.5 bg-[#B4A1FB] ml-auto md:ml-0" />
                    </div>

                    <div className="flex items-center justify-center my-auto text-[#EDECF1]">
                      {(() => {
                        const IconComp = TOOL_ICON_MAP[card.id] || Code2;
                        return <IconComp className="w-6 h-6 md:w-9 md:h-9 text-[#EDECF1]" />;
                      })()}
                    </div>

                    <div className="flex items-end justify-between">
                      <span className="text-[9px] md:text-[11px] font-bold tracking-tight text-[#EDECF1] w-full text-center truncate">
                        {card.name}
                      </span>
                      <span className="hidden md:inline text-[8px] font-mono text-white/40 shrink-0">{card.index}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            )}

            {/* Bottom Tagline & CTA Buttons */}
            <div
              className="absolute bottom-[calc(var(--frame)+56px)] left-[var(--m)] right-[var(--m)] z-30 flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6"
              style={{ opacity: 1 - smoothstep(0.12, 0.28, scrollP) }}
            >
              <p className="text-sm sm:text-base md:text-lg font-medium leading-snug text-[#0B0911] bg-white/85 md:bg-transparent backdrop-blur-md md:backdrop-blur-none px-3.5 py-2.5 md:p-0 border border-black/15 md:border-0 max-w-md">
                I engineer agentic AI systems, full-stack
                <br className="hidden sm:inline" />{" "}
                platforms &amp; offline mesh networks.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#work"
                  onClick={(e) => navigateWithSegway(e, "work", "04 // SELECTED WORK")}
                  className="px-4 sm:px-5 py-3 bg-[#0B0911] text-[#EDECF1] border border-white/20 md:border-transparent font-mono text-[11px] sm:text-[clamp(12px,0.82vw,14px)] uppercase tracking-[0.1em] font-semibold hover:bg-black transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <span>See the work</span>
                  <ArrowDown className="w-4 h-4" />
                </a>

                <a
                  href="https://github.com/hehemohit"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playSound(640)}
                  className="px-4 sm:px-5 py-3 border border-black/25 bg-white/90 backdrop-blur-sm text-[#0B0911] font-mono text-[11px] sm:text-[clamp(12px,0.82vw,14px)] uppercase tracking-[0.1em] hover:border-black/60 transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Profile</span>
                </a>
              </div>
            </div>
          </div>

          {/* LAYER 2: CIRCULAR PORTAL REVEAL -> DARK "AI ENGINEER" STAGE */}
          {toPortal > 0.001 && (
            <div
              className="absolute inset-0 overflow-hidden z-20 pointer-events-none"
              style={{
                clipPath: `circle(${portalRadius}% at ${portalCenterX}% ${portalCenterY}%)`,
              }}
            >
              {toPortal < 0.98 && (
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-40">
                  <circle
                    cx={`${portalCenterX}%`}
                    cy={`${portalCenterY}%`}
                    r={`${portalRadius}%`}
                    fill="none"
                    stroke="#B4A1FB"
                    strokeWidth="4"
                  />
                </svg>
              )}

              <div className="absolute inset-0 bg-grid-dark overflow-hidden" style={{ isolation: "isolate" }}>
                <div
                  className="absolute bottom-0 left-1/2 pointer-events-none"
                  style={{
                    width: isMobile ? "135vw" : "63vw",
                    minWidth: "460px",
                    aspectRatio: "2418 / 2402",
                    transform: `translate(calc(-50% + ${silShiftX}vw), ${silShiftY}%) scale(${silScale}) translate(${mousePos.normX * -14}px, ${mousePos.normY * -6}px)`,
                  }}
                >
                  <div className="w-full h-full bg-[#E8E6F0] silhouette-mask" />
                </div>

                <div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none px-[12vw]"
                  style={{ mixBlendMode: "difference" }}
                >
                  <h1
                    className="text-[11.2vw] font-black uppercase tracking-[-0.04em] leading-[0.88] text-[#EDECF1] whitespace-nowrap"
                    style={{ opacity: designerOpacity }}
                  >
                    AI ENGINEER
                  </h1>
                </div>
              </div>

              <div
                className="absolute top-[calc(var(--frame)+72px)] md:top-[calc(var(--frame)+84px)] left-[var(--m)] right-[var(--m)] z-30 flex flex-col md:flex-row justify-between items-start gap-5"
                style={{ opacity: designerOpacity }}
              >
                <div className="space-y-0.5 text-[#EDECF1]">
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight leading-tight">Built with systems rigor.</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight leading-tight">Scaled with agents.</p>
                </div>
                <ul className="text-left md:text-right space-y-1.5 md:space-y-2 font-mono text-[11px] sm:text-[clamp(12px,0.85vw,14px)] tracking-[0.12em] uppercase font-medium text-[#EDECF1]">
                  {["Agentic AI", "Full-Stack Web", "AWS & Cloud", "Android P2P Mesh", "Multi-Agent Ops"].map((item) => (
                    <li key={item} className="flex items-center justify-start md:justify-end gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#B4A1FB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* BOTTOM HUD BAR */}
          <div className="fixed bottom-[calc(var(--frame)+16px)] left-[var(--m)] right-[var(--m)] z-50 pointer-events-none mix-blend-difference text-white">
            <div className="flex items-center justify-between text-[10px] sm:text-[clamp(11px,0.82vw,13px)] font-mono tracking-[0.12em] mb-2 opacity-80">
              <div className="flex items-center gap-3 sm:gap-6">
                <span className="tabular-nums font-medium">{formattedTimecode}</span>
                <span>{chapterText}</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="hidden xs:inline sm:inline">BOM 19.07N 72.87E</span>
              </div>
            </div>
            <div className="w-full h-[1px] relative bg-white/25">
              <div
                className="absolute left-0 top-0 h-[1.5px] bg-white"
                style={{ width: `${Math.max(8, scrollP * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Live technical crosshair cursor readout */}
      {mousePos.x > 0 && (
        <div
          className="fixed pointer-events-none z-50 hidden md:flex items-start gap-2 font-mono text-[9px] tracking-widest opacity-55"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            transform: "translate(-5px, -8px)",
            color: isLightHud ? "#0B0911" : "#EDECF1",
          }}
        >
          <span className="text-sm leading-none font-light">+</span>
          <span className="mt-2 whitespace-nowrap">
            X {String(Math.round(mousePos.x)).padStart(4, "0")} Y {String(Math.round(mousePos.y)).padStart(4, "0")}
          </span>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 4. SELECTED WORK & EXPERIENCE SECTION (White Background + Black Ink)  */}
      {/* ===================================================================== */}
      <section
        ref={workRef}
        id="work"
        className="relative -mt-[100vh] pt-28 pb-32 px-[var(--m)] border-t border-black/15 bg-white text-black z-30 shadow-[0_-40px_100px_rgba(0,0,0,0.25)]"
      >
        <div className="w-full space-y-24">
          <header className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.14em] uppercase">
                  <span className="px-1.5 py-0.5 border border-black/30 text-black">04</span>
                  <span className="text-black/60">Selected Projects</span>
                </div>
                <h2 className="text-[clamp(56px,8.2vw,148px)] font-black uppercase tracking-[-0.04em] leading-[0.86] text-black">
                  <span className="block">PROJECTS</span>
                  <span className="inline-flex items-baseline">
                    <span>BUILT</span>
                    <span className="w-[0.16em] h-[0.16em] bg-black ml-2 inline-block" />
                  </span>
                </h2>
              </div>
              <div className="space-y-4">
                <p className="max-w-sm text-[clamp(15px,1.05vw,19px)] text-black/75 font-normal leading-relaxed">
                  Projects and production systems across agentic AI, offline P2P mesh, cloud backends, and full-stack platforms.
                </p>

                {/* View Mode Switcher: Card View (Default) vs Showcase View */}
                <div className="inline-flex items-center border border-black/25 bg-[#F7F7F8] p-1 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <button
                    type="button"
                    onClick={() => {
                      setProjectView("cards");
                      playSound(520);
                    }}
                    className={`px-3.5 py-2 inline-flex items-center gap-2 transition-colors cursor-pointer ${
                      projectView === "cards"
                        ? "bg-black text-white font-semibold"
                        : "text-black/65 hover:text-black"
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Card View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProjectView("showcase");
                      playSound(520);
                    }}
                    className={`px-3.5 py-2 inline-flex items-center gap-2 transition-colors cursor-pointer ${
                      projectView === "showcase"
                        ? "bg-black text-white font-semibold"
                        : "text-black/65 hover:text-black"
                    }`}
                  >
                    <Rows3 className="w-3.5 h-3.5" />
                    <span>Showcase View</span>
                  </button>
                </div>
              </div>
            </div>

            {projectView === "cards" ? (
              /* Category Filter Bar for Card View */
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-black/15 font-mono text-xs uppercase tracking-[0.14em]">
                {["ALL PROJECTS", "AGENTIC AI & SYSTEMS", "BACKEND & PROTOCOLS", "FULL-STACK & WEB", "GAME DEV"].map((cat) => {
                  const active = projectCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setProjectCategory(cat);
                        playSound(480);
                      }}
                      className={`pb-3.5 -mb-[1px] border-b-2 transition-colors cursor-pointer ${
                        active
                          ? "border-black text-black font-bold"
                          : "border-transparent text-black/45 hover:text-black"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Jump Index Bar for Showcase View */
              <ol className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6 border-t border-b border-black/15 font-mono text-[clamp(12.5px,0.92vw,15.5px)] font-medium tracking-[0.1em] uppercase">
                {CASES.map((navItem, i) => (
                  <li key={navItem.id}>
                    <a
                      href={`#${navItem.id}`}
                      onClick={(e) => navigateWithSegway(e, navItem.id, `0${i + 1} // ${navItem.shortName.toUpperCase()}`, -90)}
                      className="flex items-center gap-3 text-black/70 hover:text-black transition-colors group"
                    >
                      <span className="text-black/40 group-hover:text-black transition-colors">
                        0{i + 1}
                      </span>
                      <span className="font-medium">{navItem.shortName}</span>
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </header>

          {projectView === "cards" ? (
            /* DEFAULT VIEW: 3-Column Card Grid (Modeled after hehemohit.vercel.app) */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CASES.filter((item) => projectCategory === "ALL PROJECTS" || item.category === projectCategory).map((item) => (
                <article
                  key={item.id}
                  onClick={(e) => openCaseFullscreen(item, e.currentTarget)}
                  className="group flex flex-col bg-[#F7F7F8] border border-black/15 hover:border-black transition-all cursor-pointer overflow-hidden"
                >
                  {/* Card Preview Header */}
                  <div className="relative aspect-[16/10] w-full bg-white border-b border-black/15 overflow-hidden">
                    {mounted && !item.iframeBlocked && (item.embedUrl || item.liveUrl) ? (
                      <div className="w-[200%] h-[200%] origin-top-left scale-50 pointer-events-none">
                        <iframe
                          src={item.embedUrl || item.liveUrl}
                          title={`${item.title} Card Preview`}
                          loading="lazy"
                          className="w-full h-full border-0 pointer-events-none"
                          tabIndex={-1}
                        />
                      </div>
                    ) : (
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    )}

                    {/* Top-left Category Badge */}
                    <span className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-black text-white font-mono text-[9px] font-bold tracking-[0.14em] uppercase">
                      {item.category}
                    </span>

                    {/* Top-right Quick Repo / Live Links */}
                    <div
                      className="absolute top-3 right-3 z-10 flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.repoUrl && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2 py-1 bg-white/95 text-black border border-black/25 hover:bg-black hover:text-white font-mono text-[9px] font-bold tracking-[0.12em] uppercase inline-flex items-center gap-1 transition-colors"
                        >
                          <Github className="w-3 h-3" />
                          <span>REPO</span>
                        </a>
                      )}
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2 py-1 bg-white/95 text-black border border-black/25 hover:bg-black hover:text-white font-mono text-[9px] font-bold tracking-[0.12em] uppercase inline-flex items-center gap-1 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>LIVE</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 flex flex-col justify-between p-6 space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] text-black/50 uppercase">
                        <span>{item.num}</span>
                        {item.badge && (
                          <span className="px-1.5 py-0.5 border border-black/20 text-black/75 text-[9px]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl font-black uppercase tracking-tight text-black group-hover:underline underline-offset-4">
                        {item.title}
                      </h3>
                      <p className="text-sm text-black/70 leading-relaxed line-clamp-4">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.services
                          .split(",")
                          .slice(0, 3)
                          .map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 bg-white border border-black/15 font-mono text-[9px] tracking-[0.08em] text-black/80 uppercase"
                            >
                              {tech.trim()}
                            </span>
                          ))}
                      </div>
                      <span className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase inline-flex items-center gap-1 text-black">
                        <span>PREVIEW</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* 2ND OPTION: Alternating Full-Width Editorial Case Rows */
          <div className="space-y-32 md:space-y-44">
            {CASES.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-4 space-y-6 ${item.reverse ? "lg:order-2" : "lg:order-1"}`}>
                  <p className="text-[11px] font-mono tracking-[0.14em] text-black/55">{item.num}</p>

                  <div className="space-y-4">
                    <h3 className="text-4xl sm:text-5xl font-black uppercase tracking-[-0.03em] leading-[0.92] text-black">
                      {item.title}
                    </h3>
                    <div className="w-full h-[2px] bg-black" />
                  </div>

                  <dl className="space-y-2.5 text-[11px] font-mono tracking-[0.1em] uppercase pt-1">
                    <div className="flex items-baseline gap-6">
                      <dt className="w-20 shrink-0 text-black/45">ROLE</dt>
                      <dd className="flex flex-wrap items-center gap-2 text-black font-medium">
                        <span>{item.type}</span>
                        {item.badge && (
                          <span className="px-1.5 py-0.5 border border-black/30 text-[9px] text-black/80">
                            {item.badge}
                          </span>
                        )}
                      </dd>
                    </div>
                    <div className="flex items-baseline gap-6">
                      <dt className="w-20 shrink-0 text-black/45">STACK</dt>
                      <dd className="text-black/85 font-medium">{item.services}</dd>
                    </div>
                  </dl>

                  <p className="text-sm md:text-[15px] text-black/70 leading-relaxed pt-1">{item.desc}</p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={(e) => {
                        const articleEl = e.currentTarget.closest("article");
                        openCaseFullscreen(item, articleEl);
                      }}
                      className="px-5 py-3 border border-black/30 bg-transparent hover:bg-black hover:text-white hover:border-black text-black font-mono text-[clamp(12px,0.82vw,14px)] uppercase tracking-[0.1em] font-semibold transition-all inline-flex items-center gap-2.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Live Preview</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-3 border border-black/20 text-black/75 hover:text-black hover:border-black font-mono text-[clamp(12px,0.82vw,14px)] uppercase tracking-[0.1em] transition-all inline-flex items-center gap-2"
                      >
                        <span>Open Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${item.title} GitHub Repository`}
                        className="px-3.5 py-3 border border-black/20 text-black/75 hover:text-black hover:border-black font-mono text-[clamp(12px,0.82vw,14px)] uppercase tracking-[0.1em] transition-all inline-flex items-center gap-2"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Repo</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className={`lg:col-span-8 space-y-2.5 ${item.reverse ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="text-[11px] font-mono tracking-[0.1em] text-black/55">{item.fig}</div>

                  <div
                    onClick={(e) => openCaseFullscreen(item, e.currentTarget)}
                    className="group relative aspect-[16/10] w-full bg-[#F4F4F5] border border-black/25 cursor-pointer"
                  >
                    <span className="absolute -top-1 -left-1 w-2 h-2 bg-black border border-white z-20" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-black border border-white z-20" />
                    <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-black border border-white z-20" />
                    <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-black border border-white z-20" />

                    <div className="relative w-full h-full overflow-hidden bg-white">
                      {mounted && !item.iframeBlocked && (item.embedUrl || item.liveUrl) ? (
                        <div className="w-[200%] h-[200%] origin-top-left scale-50 pointer-events-none">
                          <iframe
                            src={item.embedUrl || item.liveUrl}
                            title={`${item.title} Landing Preview`}
                            loading="lazy"
                            className="w-full h-full border-0 pointer-events-none"
                            tabIndex={-1}
                          />
                        </div>
                      ) : (
                        <Image
                          src={item.img}
                          alt={item.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 66vw"
                          className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                        />
                      )}

                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-black border border-black/15 z-10">
                        {item.caption}
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                        <span className="px-3.5 py-1.5 bg-black text-white font-mono text-[10px] font-bold tracking-[0.14em] uppercase flex items-center gap-2 shadow-xl">
                          <Eye className="w-3.5 h-3.5" />
                          <span>OPEN</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>

                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black/5 border border-black/15 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-black/80">
                      {item.dims}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. WORK EXPERIENCE TIMELINE SECTION (Like hehemohit.vercel.app)       */}
      {/* ===================================================================== */}
      <section id="experience" className="relative z-30 py-28 px-[var(--m)] border-t border-black/15 bg-white text-black">
        <div className="w-full space-y-16">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.14em] uppercase">
              <span className="px-1.5 py-0.5 border border-black/30 text-black inline-flex items-center gap-1.5">
                <Briefcase className="w-3 h-3" />
                <span>05</span>
              </span>
              <span className="text-black/60">Work Experience</span>
            </div>
            <h2 className="text-[clamp(48px,7vw,120px)] font-black uppercase tracking-[-0.04em] leading-[0.88] text-black">
              EXPERIENCE<span className="w-[0.16em] h-[0.16em] bg-black ml-2 inline-block" />
            </h2>
          </div>

          <div className="space-y-16">
            {EXPERIENCES.map((exp) => (
              <div key={exp.company} className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
                <div className="md:col-span-3 flex items-start justify-between md:justify-end gap-4 pt-2">
                  <span className="font-mono text-xs tracking-[0.12em] text-black/65 uppercase font-semibold">
                    {exp.period}
                  </span>
                  <span className="w-3 h-3 border-2 border-black bg-white mt-0.5 shrink-0" />
                </div>

                <div className="md:col-span-9 border-l border-black/20 pl-6 md:pl-10 space-y-4 pb-4">
                  <div className="space-y-1">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-black">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs tracking-[0.12em] text-black/60 uppercase font-semibold">
                      {exp.company}
                    </p>
                  </div>

                  <ul className="space-y-3 pt-2">
                    {exp.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm md:text-[15px] text-black/80 leading-relaxed">
                        <span className="font-mono text-black/50 mt-0.5 shrink-0">&rarr;</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. TECHNICAL SKILLS (White Background + Black Ink)                    */}
      {/* ===================================================================== */}
      <section id="services" className="relative z-30 py-24 px-[var(--m)] border-t border-black/15 bg-white text-black">
        <div className="w-full space-y-12">
          <div className="space-y-3">
            <span className="text-xs font-mono tracking-widest text-black/60 uppercase">06 / Technical Stack</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase">
              Systems rigor, at AI speed.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Languages & Frameworks",
                Icon: Code2,
                items: "Java · Python · JavaScript · C# · Kotlin · TypeScript · SQL · React · Next.js · Node.js · Express.js · Spring Boot · React Native · LangGraph",
              },
              {
                title: "Cloud, AI & Databases",
                Icon: Cloud,
                items: "AWS (ECS Fargate, Lambda, Bedrock, API Gateway, Cognito, ElastiCache) · Strands Agents SDK · GCP · PostgreSQL · MongoDB · Redis · DynamoDB · SQLite · GCS",
              },
              {
                title: "Architecture & DevOps",
                Icon: Cpu,
                items: "Multi-Agent Orchestration · Supervisor-Worker Pattern · REST APIs · Socket.IO · SSE · Android Health Connect · Git · GitHub Actions · Docker · Kubernetes · Linux · Unity",
              },
            ].map((s) => (
              <div key={s.title} className="p-6 md:p-8 bg-[#F7F7F8] border border-black/15 space-y-4">
                <div className="w-12 h-12 border border-black/20 bg-white flex items-center justify-center">
                  <s.Icon className="w-6 h-6 text-black" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight">{s.title}</h3>
                <p className="text-sm font-mono text-black/70 leading-relaxed">{s.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. ABOUT ME SECTION (Dotted Portrait Slot + Reel, White Grid)         */}
      {/* ===================================================================== */}
      <section
        id="about"
        className="relative z-30 min-h-screen flex flex-col justify-center py-16 md:py-20 px-[var(--m)] border-t border-black/15 bg-white text-black"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.045) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      >
        <div className="w-full space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[calc(100svh-9rem)]">
            {/* LEFT COLUMN: Headline, Rotating "I BUILD" Reel & Highlighted Bio */}
            <div className="order-2 lg:order-1 lg:col-span-7 space-y-8 md:space-y-10">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.14em] uppercase">
                  <span className="px-1.5 py-0.5 border border-black/30 text-black">07</span>
                  <span className="text-black/60">About</span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-black max-w-2xl">
                  Hi, I&apos;m Mohit. An engineer from Mumbai who treats AI as a systems partner, not a shortcut.
                </h2>
              </div>

              {/* Rotating "I BUILD" Kinetic Reel with Crop Brackets */}
              <AboutDisciplinesReel />

              {/* Editorial Bio with Highlighted Inline Callouts */}
              <p className="text-sm sm:text-base md:text-lg text-black/75 leading-[1.8] max-w-2xl">
                I&apos;m Mohit, building systems at{" "}
                <span className="px-1.5 py-0.5 bg-black text-white font-semibold">AI speed</span>. Some call this the
                automation era, others the age of orchestration. What I do know:{" "}
                <span className="px-1.5 py-0.5 bg-black text-white font-semibold">
                  the stack has never moved this fast
                </span>
                . Agents reason, meshes self-heal, and software ships in hours. I trained in computer engineering,
                then multi-agent AI arrived. To replace craft? Maybe.{" "}
                <span className="px-1.5 py-0.5 bg-black text-white font-semibold">To amplify it? Yes.</span> So I
                build with it, and I ship faster and deeper. But in an artificial world, the rare thing is{" "}
                <span className="px-1.5 py-0.5 bg-black text-white font-semibold">systems rigor</span>. That&apos;s
                what production needs.{" "}
                <span className="px-1.5 py-0.5 bg-black text-white font-semibold">I build both.</span>
              </p>
            </div>

            {/* RIGHT COLUMN: Dotted-Line Portrait & Hover Video Slot */}
            <div className="order-1 lg:order-2 lg:col-span-5 w-full max-w-[440px] sm:max-w-[500px] xl:max-w-[560px] mx-auto lg:mx-0 lg:ml-auto space-y-2.5">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.1em] text-black/65">
                <span className="px-2 py-0.5 bg-[#F4F4F5] border border-black/15 text-black font-medium">
                  Mohit Jangid / Portrait
                </span>
                <span>Mumbai, IN</span>
              </div>

              <div
                className="group relative aspect-[859/1024] w-full max-h-[76vh] bg-white border border-dashed border-black/35 overflow-hidden"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.06) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              >
                {/* Portrait Image (Transparent Cutout over White Grid) */}
                <Image
                  src="/mohit-portrait.png"
                  alt="Mohit Jangid Portrait"
                  fill
                  sizes="(max-width: 640px) 440px, (max-width: 1280px) 500px, 560px"
                  className="object-contain object-bottom z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />

                {/* 4 Corner Crop Squares */}
                <span className="absolute -top-1 -left-1 w-2 h-2 bg-black border border-white z-20" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-black border border-white z-20" />
                <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-black border border-white z-20" />
                <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-black border border-white z-20" />

                {/* Internal Dotted Guide Lines */}
                <div className="absolute inset-x-0 top-1/3 border-t border-dashed border-black/15 pointer-events-none z-0" />
                <div className="absolute inset-x-0 top-2/3 border-t border-dashed border-black/15 pointer-events-none z-0" />
                <div className="absolute inset-y-0 left-1/3 border-l border-dashed border-black/15 pointer-events-none z-0" />
                <div className="absolute inset-y-0 left-2/3 border-l border-dashed border-black/15 pointer-events-none z-0" />

                {/* Subtle Dotted Hover Preview Layer */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20"
                  style={{
                    backgroundImage: "radial-gradient(rgba(11,9,17,0.18) 1px, transparent 1px)",
                    backgroundSize: "10px 10px",
                  }}
                />
              </div>

              <div className="flex justify-center pt-1">
                <span className="bg-black/5 border border-black/15 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-black/75">
                  859 &times; 1024
                </span>
              </div>
            </div>
          </div>

          {/* Education & Leadership Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-black/10">
            <div className="p-8 bg-[#F7F7F8] border border-black/15 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono tracking-widest text-black/60 uppercase">07A / Education</span>
                <GraduationCap className="w-7 h-7 text-black/75" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight">Universal College of Engineering</h3>
              <p className="text-xs font-mono text-black/55 uppercase tracking-wider">
                University of Mumbai &middot; Graduation: May 2027
              </p>
              <p className="text-sm md:text-base text-black/80">
                Bachelor of Engineering (B.E.) in Computer Engineering &mdash; Current CGPA: <strong className="text-black">8.35 / 10</strong>
              </p>
            </div>

            <div className="p-8 bg-[#F7F7F8] border border-black/15 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono tracking-widest text-black/60 uppercase">07B / Leadership</span>
                <Trophy className="w-7 h-7 text-black/75" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight">Sports Head &mdash; Students&apos; Council</h3>
              <p className="text-xs font-mono text-black/55 uppercase tracking-wider">
                AURORA Fest (UCOE) &middot; 1,000+ Students
              </p>
              <p className="text-sm md:text-base text-black/80">
                Led organization of the annual Sports Fest managing a core team for 1,000+ students; secured 1st position &amp; 8 intercollegiate medals including Volleyball.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. CONTACT SECTION & FORM (White Background + Black Ink)              */}
      {/* ===================================================================== */}
      <footer id="contact" className="relative z-30 pt-24 pb-28 px-[var(--m)] border-t border-black/15 bg-white text-black overflow-hidden">
        <div className="w-full space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* LEFT — Heading, copy, social cards & direct contact */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.14em] uppercase">
                  <span className="px-1.5 py-0.5 border border-black/30 text-black">08</span>
                  <span className="text-black/60">Contact</span>
                </div>
                <h2 className="text-[clamp(44px,6vw,96px)] font-black uppercase tracking-[-0.04em] leading-[0.88] text-black">
                  LET&apos;S
                  <br />
                  WORK
                  <br />
                  <span className="inline-flex items-baseline">
                    <span>TOGETHER</span>
                    <span className="w-[0.16em] h-[0.16em] bg-black ml-2 inline-block" />
                  </span>
                </h2>
              </div>

              <p className="text-sm md:text-base text-black/70 leading-relaxed max-w-md">
                Whether you have a specific project in mind or just want to explore a potential collaboration &mdash; I&apos;m ready to build something exceptional.
              </p>

              {/* Social cards */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <a
                  href="https://github.com/hehemohit"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col items-center justify-center gap-2.5 py-5 px-3 border border-black/15 bg-[#F7F7F8] hover:border-black hover:bg-black hover:text-white transition-all"
                >
                  <Github className="w-5 h-5" />
                  <span className="font-mono text-[10px] font-bold tracking-[0.16em]">GITHUB</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/mohit-jangid-a54762346/"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col items-center justify-center gap-2.5 py-5 px-3 border border-black/15 bg-[#F7F7F8] hover:border-black hover:bg-black hover:text-white transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                  <span className="font-mono text-[10px] font-bold tracking-[0.16em]">LINKEDIN</span>
                </a>
                <a
                  href="https://drive.google.com/file/d/1TDBcqDduiIlJQHeEDacC26IsZyi0A4qT/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col items-center justify-center gap-2.5 py-5 px-3 border border-black/15 bg-[#F7F7F8] hover:border-black hover:bg-black hover:text-white transition-all"
                >
                  <FileText className="w-5 h-5" />
                  <span className="font-mono text-[10px] font-bold tracking-[0.16em]">RESUME</span>
                </a>
              </div>

              {/* Direct contact info */}
              <div className="space-y-2.5 font-mono text-xs tracking-[0.12em] text-black/65 pt-2">
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-black shrink-0" />
                  <span>EMAIL:</span>
                  <a
                    href="mailto:mohit.jangid2805@gmail.com"
                    className="text-black font-semibold underline underline-offset-4 hover:opacity-70"
                  >
                    mohit.jangid2805@gmail.com
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-black shrink-0" />
                  <span>PHONE:</span>
                  <a
                    href="tel:+918459367927"
                    className="text-black font-semibold underline underline-offset-4 hover:opacity-70"
                  >
                    +91-8459367927
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-black shrink-0" />
                  <span>LOCATION:</span>
                  <span className="text-black font-bold">MUMBAI, INDIA</span>
                </p>
              </div>
            </div>

            {/* RIGHT — Working Contact Form */}
            <div className="lg:col-span-7 bg-[#F7F7F8] border border-black/15 p-6 sm:p-8 md:p-10">
              {contactSubmitted ? (
                <div className="flex flex-col items-center justify-center text-center py-16 gap-4">
                  <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                    Message Sent
                  </h3>
                  <p className="text-black/65 text-sm max-w-xs">
                    I&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSubmitted(false)}
                    className="mt-4 bg-black text-white font-mono font-bold text-xs tracking-[0.18em] px-8 py-4 uppercase hover:bg-black/85 transition-colors cursor-pointer"
                  >
                    SEND_ANOTHER
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-black/55"
                    >
                      NAME
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      placeholder="Your name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full bg-white border border-black/20 p-3.5 text-sm text-black focus:border-black outline-none transition-colors placeholder:text-black/35"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-black/55"
                    >
                      EMAIL
                    </label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      placeholder="you@example.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full bg-white border border-black/20 p-3.5 text-sm text-black focus:border-black outline-none transition-colors placeholder:text-black/35"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-black/55"
                    >
                      MESSAGE
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      placeholder="Project details or collaboration ideas..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full bg-white border border-black/20 p-3.5 text-sm text-black focus:border-black outline-none resize-none transition-colors placeholder:text-black/35"
                    />
                  </div>

                  {contactError && (
                    <div className="flex items-center gap-2 text-xs font-mono text-black bg-black/5 border border-black/20 px-3 py-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Transmission failed &mdash; please try again or email mohit.jangid2805@gmail.com directly.</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmittingContact}
                    className="self-start bg-black text-white font-mono font-bold text-xs tracking-[0.18em] uppercase px-10 py-4 hover:bg-black/85 transition-all inline-flex items-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>{isSubmittingContact ? "TRANSMITTING..." : "SEND_MESSAGE"}</span>
                    {!isSubmittingContact && <ArrowRight className="w-4 h-4" />}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Footer Bar */}
          <div className="pt-8 border-t border-black/15 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center sm:items-start gap-1">
              <span className="font-black text-xl tracking-tight uppercase text-black">MOHIT JANGID</span>
              <span className="font-mono text-[10px] text-black/55 uppercase tracking-[0.28em]">
                &copy; 2026 MOHIT JANGID
              </span>
            </div>
            <p className="font-mono text-[10px] text-black/55 uppercase tracking-[0.2em] hidden sm:block font-bold">
              DESIGNED &amp; BUILT WITH PRECISION
            </p>
            <div className="flex flex-wrap items-center gap-6 font-mono text-xs tracking-[0.14em] text-black/75">
              <a href="https://github.com/hehemohit" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-black hover:underline">
                <Github className="w-4 h-4" />
                <span>GITHUB</span>
              </a>
              <a href="https://www.linkedin.com/in/mohit-jangid-a54762346/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-black hover:underline">
                <Linkedin className="w-4 h-4" />
                <span>LINKEDIN</span>
              </a>
              <a href="https://leetcode.com/u/hehemohit/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-black hover:underline">
                <Code2 className="w-4 h-4" />
                <span>LEETCODE</span>
              </a>
              <a href="mailto:mohit.jangid2805@gmail.com" className="inline-flex items-center gap-2 hover:text-black hover:underline">
                <Mail className="w-4 h-4" />
                <span>EMAIL</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* EXPANDING FULL-SCREEN PROJECT SPLIT VIEW (Left: Preview | Right: Info) */}
      {/* ===================================================================== */}
      {selectedCase && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            onClick={closeCaseFullscreen}
            className={`absolute inset-0 bg-black/65 backdrop-blur-md transition-opacity duration-500 ${
              modalExpanded ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Expanding Card -> Fullscreen Container */}
          <div
            style={
              modalExpanded || !originRect
                ? { top: 0, left: 0, width: "100vw", height: "100vh" }
                : {
                    top: `${originRect.top}px`,
                    left: `${originRect.left}px`,
                    width: `${originRect.width}px`,
                    height: `${originRect.height}px`,
                  }
            }
            className="fixed z-50 bg-white text-black border border-black/20 shadow-2xl overflow-hidden flex flex-col transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            {/* Top Bar */}
            <div className="flex-none flex items-center justify-between gap-4 px-5 md:px-8 py-4 bg-white border-b border-black/15 font-mono text-xs">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-2.5 h-2.5 bg-black shrink-0" />
                <span className="font-bold text-black truncate">{selectedCase.fig}</span>
                <span className="hidden sm:inline-block px-2 py-0.5 bg-black text-white text-[9px] font-bold tracking-[0.14em] uppercase">
                  {selectedCase.category}
                </span>
              </div>

              <button
                type="button"
                onClick={closeCaseFullscreen}
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-black/25 hover:bg-black hover:text-white text-black font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer shrink-0"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Split Content: Left = Window Preview | Right = Project Info */}
            <div
              className={`flex-1 min-h-0 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-opacity duration-300 delay-150 ${
                modalExpanded ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* LEFT SIDE: Browser Window Preview */}
              <div className="lg:col-span-7 flex flex-col min-h-[260px] sm:min-h-[340px] lg:h-full bg-[#F4F4F5] border-b lg:border-b-0 lg:border-r border-black/15">
                <div className="flex-none flex items-center justify-between gap-4 px-4 py-2.5 bg-[#FAFAFA] border-b border-black/15 font-mono text-[11px] text-black/65">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-black/25" />
                      <span className="w-2.5 h-2.5 rounded-full bg-black/25" />
                      <span className="w-2.5 h-2.5 rounded-full bg-black/25" />
                    </span>
                    <span className="truncate px-2.5 py-1 bg-white border border-black/15 text-black/75 text-[10px]">
                      {selectedCase.liveUrl || selectedCase.caption}
                    </span>
                  </div>
                  {selectedCase.liveUrl && (
                    <a
                      href={selectedCase.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-black font-semibold hover:underline shrink-0"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="relative flex-1 w-full bg-white overflow-hidden">
                  {!selectedCase.iframeBlocked && (selectedCase.embedUrl || selectedCase.liveUrl) ? (
                    <iframe
                      src={selectedCase.embedUrl || selectedCase.liveUrl}
                      title={`${selectedCase.title} Live Preview`}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-[#F7F7F8] space-y-6">
                      <div className="w-14 h-14 border border-black/25 bg-white flex items-center justify-center">
                        <ExternalLink className="w-6 h-6 text-black" />
                      </div>
                      <div className="space-y-2.5 max-w-md">
                        <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-black/50">
                          IFRAME PREVIEW RESTRICTED
                        </p>
                        <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
                          Live Preview Unavailable Here
                        </h4>
                        <p className="text-sm text-black/70 leading-relaxed">
                          It is not possible to view <strong className="text-black">{selectedCase.title}</strong> inside an embedded window here. Please open the redirected link directly to explore the live site.
                        </p>
                      </div>
                      {selectedCase.liveUrl && (
                        <a
                          href={selectedCase.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-6 py-3.5 bg-black text-white font-mono text-xs font-bold tracking-[0.16em] uppercase hover:bg-black/85 transition-colors inline-flex items-center gap-2.5"
                        >
                          <span>Open {selectedCase.shortName} Directly</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT SIDE: Website & Project Info */}
              <div className="lg:col-span-5 h-full overflow-y-auto p-6 sm:p-8 lg:p-10 space-y-8 bg-white">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs tracking-[0.12em] text-black/55 uppercase">
                    <span>{selectedCase.num}</span>
                    {selectedCase.badge && (
                      <span className="px-2 py-0.5 border border-black/30 text-black font-semibold text-[10px]">
                        {selectedCase.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[-0.03em] leading-[0.92] text-black">
                    {selectedCase.title}
                  </h3>

                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-black/60 font-semibold">
                    {selectedCase.type}
                  </p>

                  <div className="w-full h-[2px] bg-black" />
                </div>

                <p className="text-sm sm:text-base text-black/80 leading-relaxed">
                  {selectedCase.desc}
                </p>

                <div className="space-y-3">
                  <h4 className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-black/50">
                    ARCHITECTURE &amp; HIGHLIGHTS
                  </h4>
                  <ul className="space-y-3">
                    {selectedCase.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-black/85 leading-relaxed">
                        <ArrowRight className="w-4 h-4 text-black/50 mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-2">
                  <h4 className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-black/50">
                    TECH STACK
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCase.services.split(",").map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-[#F7F7F8] border border-black/15 font-mono text-[10px] tracking-[0.1em] text-black uppercase font-medium"
                      >
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-black/15 flex flex-wrap items-center gap-3">
                  {selectedCase.liveUrl && (
                    <a
                      href={selectedCase.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 bg-black text-white font-mono text-xs uppercase tracking-[0.12em] font-semibold hover:bg-black/85 transition-colors inline-flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Live Site</span>
                    </a>
                  )}
                  {selectedCase.repoUrl && (
                    <a
                      href={selectedCase.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 border border-black/30 text-black font-mono text-xs uppercase tracking-[0.12em] font-semibold hover:bg-black hover:text-white transition-colors inline-flex items-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
