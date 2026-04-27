import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Circle,
  CheckCircle2,
  MessageCircle,
  Calendar,
  ListChecks,
  Info,
  Menu,
  X,
  Send,
  Bell,
  ExternalLink,
  AlertTriangle,
  FileText,
  MapPin,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Shield,
  Clock,
  Mail,
} from "lucide-react";

const COLORS = {
  bg: "#efe7d6",
  bgDeep: "#e6dcc8",
  paper: "#fbf6ec",
  ink: "#1c1410",
  inkSoft: "#5a4a3e",
  inkSofter: "#8a7869",
  line: "#d6c9b4",
  lineSoft: "#e7dcc7",
  accent: "#c43c2a",
  accentDeep: "#8a2818",
  accentSoft: "#f1d4cc",
  moss: "#4d5e3b",
  mossSoft: "#cfd5be",
  ochre: "#c69032",
  ochreSoft: "#ebd9b6",
};

// Backwards-compat aliases used elsewhere in the file.
COLORS.surface = COLORS.paper;
COLORS.border = COLORS.line;
COLORS.borderSoft = COLORS.lineSoft;
COLORS.sage = COLORS.moss;
COLORS.sageSoft = COLORS.mossSoft;
COLORS.amber = COLORS.ochre;
COLORS.amberSoft = COLORS.ochreSoft;

const FONT_LINK_HREF =
  "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Hanken+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";

function injectFontsAndBaseCSS() {
  if (document.getElementById("nie-fonts")) return;
  const link = document.createElement("link");
  link.id = "nie-fonts";
  link.rel = "stylesheet";
  link.href = FONT_LINK_HREF;
  document.head.appendChild(link);

  const azulejoSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'%3E%3Cg fill='none' stroke='%23${COLORS.ink.slice(1)}' stroke-width='0.6' opacity='0.07'%3E%3Cpath d='M22 2 L26 18 L42 22 L26 26 L22 42 L18 26 L2 22 L18 18 Z'/%3E%3Ccircle cx='22' cy='22' r='4'/%3E%3Cpath d='M0 0 L44 0 L44 44 L0 44 Z'/%3E%3C/g%3E%3C/svg%3E`;

  const style = document.createElement("style");
  style.id = "nie-base-css";
  style.textContent = `
    :root {
      --bg: ${COLORS.bg};
      --bg-deep: ${COLORS.bgDeep};
      --paper: ${COLORS.paper};
      --ink: ${COLORS.ink};
      --ink-soft: ${COLORS.inkSoft};
      --ink-softer: ${COLORS.inkSofter};
      --line: ${COLORS.line};
      --line-soft: ${COLORS.lineSoft};
      --accent: ${COLORS.accent};
      --accent-deep: ${COLORS.accentDeep};
      --moss: ${COLORS.moss};
      --ochre: ${COLORS.ochre};
    }
    body { background: var(--bg); }

    .font-display { font-family: 'Instrument Serif', 'Times New Roman', serif; font-feature-settings: 'kern' on, 'liga' on; letter-spacing: -0.02em; }
    .font-body { font-family: 'Hanken Grotesk', system-ui, sans-serif; }
    .font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; font-feature-settings: 'ss02' on, 'ss03' on; }

    .nie-root { font-family: 'Hanken Grotesk', system-ui, sans-serif; color: var(--ink); -webkit-font-smoothing: antialiased; }

    /* Spanish azulejo-inspired background pattern, very subtle */
    .azulejo {
      background-image: url("data:image/svg+xml;utf8,${azulejoSvg}");
      background-size: 44px 44px;
    }
    .azulejo-fade {
      background-image:
        linear-gradient(180deg, transparent 0%, var(--bg) 70%),
        url("data:image/svg+xml;utf8,${azulejoSvg}");
      background-size: 100%, 44px 44px;
    }

    /* Editorial eyebrow / kicker text in monospace */
    .kicker {
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 11px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--ink-soft);
      font-weight: 500;
    }

    /* Big numeral anchor */
    .numeral {
      font-family: 'Instrument Serif', serif;
      font-style: italic;
      font-weight: 400;
      line-height: 0.85;
      color: var(--accent);
    }

    /* Drop cap for editorial body text */
    .dropcap::first-letter {
      font-family: 'Instrument Serif', serif;
      font-style: italic;
      font-size: 5.2em;
      line-height: 0.85;
      float: left;
      padding: 0.04em 0.12em 0 0;
      color: var(--accent);
      font-weight: 400;
    }

    @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes drawIn { from { stroke-dashoffset: 200; opacity: 0; } to { stroke-dashoffset: 0; opacity: 1; } }
    @keyframes wiggle { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }

    /* Typesetting: characters drop into baseline */
    @keyframes typeset {
      0% { opacity: 0; transform: translateY(0.6em) rotate(-3deg); filter: blur(2px); }
      60% { filter: blur(0); }
      100% { opacity: 1; transform: translateY(0) rotate(0deg); filter: blur(0); }
    }
    .typeset-char {
      display: inline-block;
      opacity: 0;
      animation: typeset 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
      will-change: transform, opacity;
    }
    .typeset-char.space { width: 0.28em; }

    /* Step completion micro-flourish */
    @keyframes flourishPulse {
      0% { opacity: 0; transform: scale(0.4) rotate(-30deg); }
      40% { opacity: 1; transform: scale(1.2) rotate(8deg); }
      100% { opacity: 1; transform: scale(1) rotate(0deg); }
    }
    .flourish-pulse { animation: flourishPulse 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both; }

    /* Big mark for the completion overlay */
    @keyframes markDraw {
      0% { opacity: 0; transform: scale(0.3) rotate(-20deg); }
      50% { opacity: 1; transform: scale(1.15) rotate(8deg); }
      100% { opacity: 1; transform: scale(1) rotate(0deg); }
    }
    .mark-draw { animation: markDraw 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; }

    /* Numeral hover tilt: numerals feel like loose movable type */
    .numeral-tilt {
      display: inline-block;
      transition: transform 250ms cubic-bezier(0.2, 0.7, 0.2, 1);
      transform-origin: 60% 80%;
    }
    .numeral-tilt:hover {
      transform: rotate(-3deg) translate(-2px, -1px);
    }

    /* CTA arrow slide on hover */
    .cta-arrow {
      display: inline-flex;
      transition: transform 200ms cubic-bezier(0.2, 0.7, 0.2, 1);
    }
    .cta-btn:hover .cta-arrow { transform: translateX(4px); }
    .cta-btn { position: relative; }
    .cta-btn::after {
      content: "";
      position: absolute;
      left: 0; right: 0; bottom: 0;
      height: 0;
      background: var(--accent);
      transition: height 200ms cubic-bezier(0.2, 0.7, 0.2, 1);
    }
    .cta-btn:hover::after { height: 2px; }

    .fade-up { animation: fadeUp 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) forwards; }
    .fade-up-d1 { animation: fadeUp 0.7s 0.08s cubic-bezier(0.2, 0.7, 0.2, 1) forwards; opacity: 0; }
    .fade-up-d2 { animation: fadeUp 0.7s 0.16s cubic-bezier(0.2, 0.7, 0.2, 1) forwards; opacity: 0; }
    .fade-up-d3 { animation: fadeUp 0.7s 0.24s cubic-bezier(0.2, 0.7, 0.2, 1) forwards; opacity: 0; }
    .fade-up-d4 { animation: fadeUp 0.7s 0.32s cubic-bezier(0.2, 0.7, 0.2, 1) forwards; opacity: 0; }
    .fade-in { animation: fadeIn 1s ease forwards; }

    .nie-card {
      background: var(--paper);
      border: 1px solid var(--line);
      border-radius: 4px;
    }
    .nie-card-flat {
      background: transparent;
      border-top: 1px solid var(--line);
      border-bottom: 1px solid var(--line);
    }

    .nie-btn { transition: all 0.2s cubic-bezier(0.2, 0.7, 0.2, 1); }
    .nie-btn:hover { transform: translateY(-1px); }

    .nie-link { color: var(--accent); text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
    .nie-link:hover { color: var(--ink); text-decoration-color: var(--ink); }

    /* Hard editorial rule */
    .rule { border: 0; border-top: 1px solid var(--ink); margin: 0; }
    .rule-soft { border: 0; border-top: 1px solid var(--line); margin: 0; }

    input, textarea, select, button { font-family: inherit; }
    .scrollbar-thin::-webkit-scrollbar { width: 6px; }
    .scrollbar-thin::-webkit-scrollbar-thumb { background: var(--line); border-radius: 0; }
    ::selection { background: var(--accent); color: var(--paper); }

    /* Italic emphasis used throughout for editorial flair */
    em.flourish {
      font-family: 'Instrument Serif', serif;
      font-style: italic;
      font-weight: 400;
      color: var(--accent);
      letter-spacing: -0.01em;
    }

    /* Animated strikethrough draws left-to-right on step completion */
    .step-title-text {
      position: relative;
      background-image: linear-gradient(var(--moss), var(--moss));
      background-repeat: no-repeat;
      background-size: 0% 1px;
      background-position: 0 62%;
      transition: background-size 0.55s cubic-bezier(0.2, 0.7, 0.2, 1), color 0.4s ease;
    }
    .step-title-text.done { background-size: 100% 1px; }

    /* Step expand uses grid-rows trick for smooth height transition */
    .step-expand {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.7, 0.2, 1);
    }
    .step-expand.open { grid-template-rows: 1fr; }
    .step-expand > .step-expand-track { overflow: hidden; }
    .step-expand-inner {
      opacity: 0;
      transform: translateY(-6px);
      transition: opacity 0.4s 0.08s ease, transform 0.4s 0.08s cubic-bezier(0.2, 0.7, 0.2, 1);
    }
    .step-expand.open .step-expand-inner {
      opacity: 1;
      transform: translateY(0);
    }

    /* Respect users who do not want motion */
    @media (prefers-reduced-motion: reduce) {
      .typeset-char, .flourish-pulse, .mark-draw, .fade-up,
      .fade-up-d1, .fade-up-d2, .fade-up-d3, .fade-up-d4, .fade-in {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
      .step-expand, .step-title-text, .numeral-tilt, .nie-btn, .cta-btn::after {
        transition: none !important;
      }
    }
  `;
  document.head.appendChild(style);
}

const STORAGE_KEYS = {
  profile: "nie:profile",
  completed: "nie:completed",
  email: "nie:email",
  chat: "nie:chat",
};

async function safeGet(key) {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(key);
    return v ? JSON.parse(v) : null;
  } catch {
    return null;
  }
}
async function safeSet(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
async function safeDelete(key) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {}
}

function generateGuide(profile) {
  const { citizenship, campus } = profile;
  const isEU = citizenship === "eu";
  const isMadrid = campus === "madrid";

  const cityLabel = isMadrid ? "Madrid" : "Segovia";

  const officeText = isMadrid
    ? "In Madrid, the typical office is the Oficina de Extranjería at Avenida de los Poblados s/n (Aluche, metro Aluche, line 5). For TIE fingerprinting some Comisarías de Policía Nacional are also used."
    : "In Segovia, the relevant office is the Subdelegación del Gobierno en Segovia (Plaza Reina Doña Juana, s/n). Fingerprinting and TIE pickup happen at the local Comisaría de Policía Nacional.";

  const padronTip = isMadrid
    ? "Madrid releases padrón slots through sede.madrid.es. Slots fill up quickly, often weeks in advance. Try refreshing late at night."
    : "Segovia is smaller and the Ayuntamiento usually has shorter waits. You can often walk in or get an appointment within a week.";

  const enrollmentSource = isMadrid
    ? "Request your enrollment certificate (carta de matrícula) from IE Student Services. You can ask through the student portal or directly at the IE Tower reception."
    : "Request your enrollment certificate (carta de matrícula) from IE Student Services. The Segovia campus office in Santa Cruz la Real can issue it for you.";

  const steps = [];

  steps.push({
    id: "padron",
    title: "Register at your local town hall",
    short: "Empadronamiento",
    description:
      "The empadronamiento is a free certificate from the Ayuntamiento confirming your address. It is the foundation of every other step. Without it, you usually cannot proceed.",
    docs: [
      "Passport or national ID",
      "Rental contract, deed, or signed authorization from the property owner",
      "Recent utility bill in some districts",
    ],
    forms: [
      isMadrid
        ? {
            name: "Madrid padrón portal",
            url: "https://sede.madrid.es",
            note: "Search for 'empadronamiento' on the sede electrónica.",
          }
        : {
            name: "Ayuntamiento de Segovia",
            url: "https://www.segovia.es",
            note: "Padrón office is at the Ayuntamiento on Plaza Mayor.",
          },
    ],
    tips: [
      padronTip,
      "If you live in IE student residences (like Aravaca, Pirineos, or Segovia residences), the residence office can give you a padrón-ready document.",
    ],
    warnings: [
      "If you cannot show a rental contract, ask your landlord for an autorización de empadronamiento. Hostels and short-term Airbnbs almost never provide this.",
    ],
  });

  if (isEU) {
    steps.push({
      id: "form-ex18",
      title: "Fill out form EX-18",
      short: "EU Citizen Registration",
      description:
        "EX-18 is the application for the EU Citizen Registration Certificate. As an EU, EEA, or Swiss citizen this is the document that gives you your NIE and proves your right to reside.",
      docs: ["Passport or national ID"],
      forms: [
        {
          name: "Form EX-18 (PDF)",
          url: "https://www.inclusion.gob.es/documents/410169/2156469/18-Certificado_residencia_comunitaria.pdf",
        },
      ],
      tips: [
        "Print two copies. The office keeps one and stamps the other for you.",
        "Use blue or black ink and write in capital letters.",
        "Tick 'Estudiante con recursos suficientes y seguro de enfermedad' under situation in Spain.",
      ],
      warnings: [
        "The EU registration is permanent unless you leave Spain for more than two years. There is no renewal cycle.",
      ],
    });
  } else {
    steps.push({
      id: "form-ex17",
      title: "Fill out form EX-17",
      short: "TIE Application",
      description:
        "EX-17 is the application for the TIE, the physical residence card for non-EU residents. Your NIE number is printed on the TIE. As an IE student on a study visa, this is the form you need.",
      docs: [
        "Passport with your student visa stamp",
        "Visa resolution document from the Spanish consulate",
      ],
      forms: [
        {
          name: "Form EX-17 (PDF)",
          url: "https://www.inclusion.gob.es/documents/410169/2156469/17-Formulario_TIE.pdf",
        },
      ],
      tips: [
        "Apply within 30 days of arriving in Spain. The countdown starts from the date you entered the country.",
        "Tick 'TARJETA INICIAL' on the second page.",
        "Save a clean photo of your visa stamp before you submit.",
      ],
      warnings: [
        "Missing the 30-day window is the most common reason IE students get rejected or have to redo paperwork. Plan the appointment as soon as you have your padrón.",
      ],
    });
  }

  steps.push({
    id: "modelo-790",
    title: "Pay the government fee",
    short: "Modelo 790, code 012",
    description:
      "You need to pay an administrative fee before your appointment. Print the stamped receipt and bring it with you.",
    docs: ["Passport for the data entry"],
    forms: [
      {
        name: "Modelo 790 código 012",
        url: "https://sede.policia.gob.es/Tasa790_012/",
      },
    ],
    tips: [
      isEU
        ? "EU registration is around 12 euros."
        : "TIE for an initial student authorization is around 16 to 22 euros.",
      "Pay at any major bank with the printed form. CaixaBank and Santander branches near both campuses are reliable.",
    ],
    warnings: [
      "Without the stamped paid receipt your application will not be processed at the appointment.",
    ],
  });

  steps.push({
    id: "uni-letter",
    title: "Get your IE enrollment certificate",
    short: "Carta de matrícula",
    description:
      "You need official proof that you are currently enrolled at IE University. The certificate must include your program, start and end dates, and weekly hours.",
    docs: ["IE student ID", "Passport"],
    forms: [],
    tips: [
      enrollmentSource,
      "Ask for the version with the official seal and dean's signature, in Spanish.",
      "Request it at least one week before your appointment, especially around enrollment season.",
    ],
    warnings: [
      "An acceptance letter is not enough. The office wants a current enrollment certificate. They will reject the older admission letter.",
    ],
  });

  if (isEU) {
    steps.push({
      id: "means",
      title: "Show health insurance and financial means",
      short: "Insurance and funds",
      description:
        "EU students must demonstrate they have health coverage and enough money to live in Spain without depending on public funds.",
      docs: [
        "European Health Insurance Card (EHIC) or full private health insurance",
        "Bank statement or scholarship letter showing roughly 600 euros per month for the duration of your studies",
      ],
      forms: [],
      tips: [
        "Travel insurance is usually not accepted. Ask your provider for a 'certificado de cobertura sanitaria sin copago' covering Spain.",
        "Many IE students use IE's recommended providers like Sanitas, ASISA, or Caser. Any of these issue the right certificate.",
        "A parent's bank statement plus a notarized letter of financial responsibility is generally accepted.",
      ],
      warnings: [
        "Officials can reject thin documentation on the spot. Bring more than the minimum if you can.",
      ],
    });
  }

  steps.push({
    id: "appointment",
    title: "Book your appointment",
    short: "Cita previa",
    description:
      "Slots are released continuously and disappear in seconds, especially in Madrid. You will likely need to refresh many times.",
    docs: ["Passport number for the form", "All your prior documents ready"],
    forms: [
      {
        name: "Cita previa portal",
        url: "https://icp.administracionelectronica.gob.es/icpplus/index.html",
      },
    ],
    tips: [
      isMadrid
        ? "Madrid is the hardest city in Spain for cita previa. Try early mornings (8 to 9), late evenings, and especially Tuesdays and Thursdays."
        : "Segovia has a small office and slots are easier to find. Mornings during the week usually work.",
      "Use a wired connection if possible. Some mobile networks block the captcha and waste your slot.",
      isEU
        ? "Choose 'Certificados UE' as the procedure."
        : "Choose 'Toma de huellas (Expedición de tarjeta) y Renovación de Tarjeta de Larga Duración' as the procedure.",
    ],
    warnings: [
      "Avoid websites that resell appointments for a fee. The booking can be cancelled on the day and you will lose the money.",
    ],
  });

  steps.push({
    id: "attend",
    title: "Attend your appointment",
    short: `In ${cityLabel}`,
    description: `Show up 15 minutes early with all your documents organized. ${officeText}`,
    docs: [
      "All previous forms and receipts (originals plus one photocopy each)",
      "Passport and a photocopy of the photo and visa pages",
      "Recent passport-style photo (white background, 32x26 mm)",
    ],
    forms: [],
    tips: [
      "Carry everything in a folder, in the order the official will ask for it: passport, form, fee receipt, padrón, enrollment letter, insurance, funds.",
      "If your Spanish is limited, bring a Spanish-speaking friend or classmate. IE has many bilingual students happy to help.",
    ],
    warnings: [
      "Missing a single document usually means rebooking the entire appointment. Double-check the night before.",
    ],
  });

  if (!isEU) {
    steps.push({
      id: "fingerprint",
      title: "Fingerprinting at the police station",
      short: "Toma de huellas",
      description:
        "After your initial submission, you book a separate appointment at the Comisaría de Policía Nacional to give fingerprints. This is required to issue the physical TIE card.",
      docs: [
        "Resguardo (acknowledgment) from your initial submission",
        "Passport",
        "Modelo 790 paid receipt for the TIE issuance fee",
        "3 passport-style photos (white background, 32x26 mm)",
      ],
      forms: [],
      tips: [
        "This is booked through the same cita previa portal but under a different procedure: 'Toma de huellas'.",
        "In Segovia, slots are easier. In Madrid, prepare to refresh.",
      ],
      warnings: [
        "The card takes around 30 to 40 days to be ready after fingerprinting.",
      ],
    });

    steps.push({
      id: "pickup",
      title: "Pick up your TIE card",
      short: "Recogida del TIE",
      description:
        "Once your TIE is ready, return to the same Comisaría in person to collect it. This is the final step.",
      docs: ["Passport", "Resguardo from the fingerprinting day"],
      forms: [],
      tips: [
        "Cards must be picked up in person. Nobody else can collect it for you, even with a power of attorney.",
        "Check the expiration date matches your student visa.",
      ],
      warnings: [
        "Cards left uncollected for too long are returned and you will have to apply again from the start.",
      ],
    });
  }

  return steps;
}

function capitalize(s) {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default function App() {
  const [page, setPage] = useState("home");
  const [profile, setProfile] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [email, setEmail] = useState("");
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [navOpen, setNavOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [heroAnimated, setHeroAnimated] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  const [completionShownThisSession, setCompletionShownThisSession] = useState(false);

  useEffect(() => {
    injectFontsAndBaseCSS();
    (async () => {
      const p = await safeGet(STORAGE_KEYS.profile);
      const c = await safeGet(STORAGE_KEYS.completed);
      const e = await safeGet(STORAGE_KEYS.email);
      const ch = await safeGet(STORAGE_KEYS.chat);
      // Only accept profiles with the current schema (citizenship + campus)
      if (p && p.citizenship && p.campus) {
        setProfile(p);
        if (c) setCompleted(c);
      }
      if (e) {
        setEmail(e);
        setEmailSubscribed(true);
      }
      if (ch) setChatMessages(ch);
      setHydrated(true);
    })();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (profile) safeSet(STORAGE_KEYS.profile, profile);
  }, [profile, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeSet(STORAGE_KEYS.completed, completed);
  }, [completed, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (chatMessages.length > 0) safeSet(STORAGE_KEYS.chat, chatMessages);
  }, [chatMessages, hydrated]);

  const go = (p) => {
    setPage(p);
    setNavOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const guide = profile ? generateGuide(profile) : null;
  const completedCount = guide ? guide.filter((s) => completed.includes(s.id)).length : 0;
  const totalSteps = guide ? guide.length : 0;

  const triggerCompletion = () => {
    if (completionShownThisSession) return;
    setCompletionShownThisSession(true);
    // Small delay so user sees the strikethrough land first
    setTimeout(() => setShowCompletion(true), 450);
  };

  return (
    <div className="nie-root min-h-screen" style={{ background: COLORS.bg }}>
      <Nav page={page} go={go} navOpen={navOpen} setNavOpen={setNavOpen} hasGuide={!!profile} />

      <main className="pb-24">
        {page === "home" && (
          <Home
            go={go}
            hasGuide={!!profile}
            progress={{ completedCount, totalSteps }}
            heroAnimated={heroAnimated}
            onHeroAnimated={() => setHeroAnimated(true)}
          />
        )}
        {page === "guide" && (
          <GuideRouter
            profile={profile}
            setProfile={setProfile}
            completed={completed}
            setCompleted={setCompleted}
            guide={guide}
            go={go}
            onCompleteAll={triggerCompletion}
          />
        )}
        {page === "appointments" && (
          <Appointments
            email={email}
            setEmail={setEmail}
            emailSubscribed={emailSubscribed}
            setEmailSubscribed={setEmailSubscribed}
          />
        )}
        {page === "chat" && <Chat messages={chatMessages} setMessages={setChatMessages} profile={profile} />}
        {page === "about" && <About />}
      </main>

      <Footer go={go} />

      {showCompletion && (
        <CompletionOverlay
          profile={profile}
          guide={guide}
          onClose={() => setShowCompletion(false)}
        />
      )}
    </div>
  );
}

function Nav({ page, go, navOpen, setNavOpen, hasGuide }) {
  const items = [
    { id: "home", label: "Home" },
    { id: "guide", label: hasGuide ? "Your Guide" : "Get Your Guide" },
    { id: "appointments", label: "Appointments" },
    { id: "chat", label: "Assistant" },
    { id: "about", label: "About" },
  ];

  const [scrollPct, setScrollPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const max = (doc.scrollHeight || 0) - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(1, Math.max(0, scrollTop / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [page]);

  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-md"
      style={{
        background: "rgba(239, 231, 214, 0.88)",
        borderBottom: `1px solid ${COLORS.line}`,
      }}
    >
      {/* Scroll progress bar, sits at the very bottom edge of the nav */}
      <div
        className="absolute left-0 bottom-0 h-[2px]"
        style={{
          width: `${scrollPct * 100}%`,
          background: COLORS.accent,
          transition: "width 80ms linear",
        }}
      />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
        <button onClick={() => go("home")} className="flex items-baseline gap-2.5 nie-btn">
          <span
            className="font-mono text-[10px] tabular-nums"
            style={{
              color: COLORS.accent,
              letterSpacing: "0.1em",
              fontWeight: 500,
            }}
          >
            №01
          </span>
          <span
            className="font-display text-2xl leading-none"
            style={{ fontWeight: 400, color: COLORS.ink }}
          >
            NIE
            <em
              style={{
                fontStyle: "italic",
                color: COLORS.accent,
                marginLeft: "0.15em",
              }}
            >
              guide
            </em>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-0">
          {items.map((it, idx) => (
            <button
              key={it.id}
              onClick={() => go(it.id)}
              className="px-3 py-2 text-sm nie-btn relative"
              style={{
                color: page === it.id ? COLORS.ink : COLORS.inkSoft,
                fontWeight: page === it.id ? 600 : 400,
              }}
            >
              {page === it.id && (
                <span
                  className="absolute"
                  style={{
                    left: "12px",
                    right: "12px",
                    bottom: "4px",
                    height: "1px",
                    background: COLORS.accent,
                  }}
                />
              )}
              {it.label}
            </button>
          ))}
        </nav>

        <button
          className="md:hidden p-2"
          onClick={() => setNavOpen(!navOpen)}
          style={{ color: COLORS.ink }}
        >
          {navOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {navOpen && (
        <div className="md:hidden border-t" style={{ borderColor: COLORS.line }}>
          <div className="max-w-6xl mx-auto px-5 py-3 flex flex-col">
            {items.map((it, idx) => (
              <button
                key={it.id}
                onClick={() => go(it.id)}
                className="px-2 py-3 text-left text-sm border-b nie-btn flex items-center justify-between"
                style={{
                  color: page === it.id ? COLORS.ink : COLORS.inkSoft,
                  borderColor: COLORS.lineSoft,
                  fontWeight: page === it.id ? 600 : 400,
                }}
              >
                <span>{it.label}</span>
                <span
                  className="font-mono text-[10px]"
                  style={{ color: page === it.id ? COLORS.accent : COLORS.inkSofter }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function TypesetLine({ text, baseDelay = 0, animate = true }) {
  if (!animate) {
    return <>{text}</>;
  }
  const chars = Array.from(text);
  return (
    <>
      {chars.map((c, i) => (
        <span
          key={i}
          className={`typeset-char${c === " " ? " space" : ""}`}
          style={{
            animationDelay: `${baseDelay + i * 0.03}s`,
          }}
        >
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </>
  );
}

function Home({ go, hasGuide, progress, heroAnimated, onHeroAnimated }) {
  useEffect(() => {
    if (!heroAnimated) {
      // Mark as animated once we have rendered, so coming back does not replay
      const t = setTimeout(() => onHeroAnimated && onHeroAnimated(), 1800);
      return () => clearTimeout(t);
    }
  }, [heroAnimated, onHeroAnimated]);

  return (
    <div>
      {/* Hero */}
      <section
        className="relative azulejo-fade"
        style={{ borderBottom: `1px solid ${COLORS.line}` }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-14 relative">
          {/* Top kicker */}
          <div
            className="kicker fade-up flex items-center gap-3 mb-10"
          >
            <span
              style={{
                width: 32,
                height: 1,
                background: COLORS.accent,
                display: "inline-block",
              }}
            />
            <span>NIE Guide</span>
            <span style={{ color: COLORS.line }}>·</span>
            <span>IE Madrid &amp; Segovia</span>
            <span style={{ color: COLORS.line }}>·</span>
            <span style={{ color: COLORS.accent }}>Edición 2026</span>
          </div>

          <div className="grid md:grid-cols-12 gap-6 sm:gap-10 items-start">
            <div className="md:col-span-8 relative">
              <h1
                className="font-display"
                style={{
                  fontSize: "clamp(3rem, 9vw, 7.5rem)",
                  fontWeight: 400,
                  lineHeight: 0.92,
                  color: COLORS.ink,
                  letterSpacing: "-0.025em",
                }}
              >
                <TypesetLine text="The whole" baseDelay={0} animate={!heroAnimated} />
                <br />
                <TypesetLine text="NIE process," baseDelay={0.32} animate={!heroAnimated} />
                <br />
                <em
                  style={{
                    fontStyle: "italic",
                    fontWeight: 400,
                    color: COLORS.accent,
                  }}
                >
                  <TypesetLine text="sin pánico." baseDelay={0.7} animate={!heroAnimated} />
                </em>
              </h1>

              <p
                className="mt-8 max-w-xl fade-up-d1"
                style={{
                  color: COLORS.ink,
                  fontSize: "1.125rem",
                  lineHeight: 1.55,
                  fontWeight: 400,
                }}
              >
                A guide built by IE students for IE students. Forms, offices, the
                actual <em className="flourish">cita previa</em> portal to
                refresh, and what to expect when you walk in.
              </p>

              <div className="mt-10 flex flex-wrap gap-3 fade-up-d2">
                <button
                  onClick={() => go("guide")}
                  className="nie-btn cta-btn inline-flex items-center gap-3 px-6 py-3.5 text-sm"
                  style={{
                    background: COLORS.ink,
                    color: COLORS.bg,
                    fontWeight: 600,
                    borderRadius: 0,
                    letterSpacing: "0.02em",
                  }}
                >
                  <span>{hasGuide ? "Continue your guide" : "Generate my guide"}</span>
                  <span className="cta-arrow"><ArrowRight size={16} /></span>
                </button>
                <button
                  onClick={() => go("chat")}
                  className="nie-btn cta-btn inline-flex items-center gap-3 px-6 py-3.5 text-sm"
                  style={{
                    background: "transparent",
                    color: COLORS.ink,
                    border: `1px solid ${COLORS.ink}`,
                    fontWeight: 500,
                    borderRadius: 0,
                  }}
                >
                  <MessageCircle size={14} />
                  <span>Ask the assistant</span>
                </button>
              </div>
            </div>

            {/* Right rail */}
            <div className="md:col-span-4 fade-up-d3">
              <div
                className="relative"
                style={{
                  borderTop: `1px solid ${COLORS.ink}`,
                  borderBottom: `1px solid ${COLORS.line}`,
                }}
              >
                <div
                  className="kicker pt-3 pb-1 flex items-center justify-between"
                >
                  <span>{hasGuide ? "Your progress" : "What you get"}</span>
                  <span
                    className="font-mono"
                    style={{ color: COLORS.accent, fontSize: 11 }}
                  >
                    №.{hasGuide ? "PROG" : "00"}
                  </span>
                </div>

                {hasGuide && progress.totalSteps > 0 ? (
                  <div className="pb-5 pt-2">
                    <div className="flex items-baseline gap-3">
                      <span
                        className="font-display"
                        style={{
                          fontSize: "5rem",
                          lineHeight: 0.85,
                          fontStyle: "italic",
                          color: COLORS.ink,
                          fontWeight: 400,
                        }}
                      >
                        {progress.completedCount}
                      </span>
                      <span
                        className="font-mono"
                        style={{ color: COLORS.inkSoft, fontSize: 12 }}
                      >
                        / {progress.totalSteps} STEPS
                      </span>
                    </div>
                    <div
                      className="mt-4 h-[2px]"
                      style={{ background: COLORS.line }}
                    >
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${(progress.completedCount / progress.totalSteps) * 100}%`,
                          background: COLORS.accent,
                        }}
                      />
                    </div>
                    <button
                      onClick={() => go("guide")}
                      className="mt-5 text-sm flex items-center gap-2 nie-btn"
                      style={{ color: COLORS.accent, fontWeight: 600 }}
                    >
                      <span style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
                        Open dashboard
                      </span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ) : (
                  <ul className="pb-5 pt-3 divide-y" style={{ borderColor: COLORS.lineSoft }}>
                    {[
                      ["01", "A checklist for your case"],
                      ["02", "Forms with official links"],
                      ["03", "An assistant for the weird stuff"],
                      ["04", "Cita previa alerts"],
                    ].map(([n, label], i) => (
                      <li
                        key={i}
                        className="py-2.5 flex items-center justify-between gap-3"
                        style={{ borderTop: i === 0 ? "none" : `1px solid ${COLORS.lineSoft}` }}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="font-mono"
                            style={{ color: COLORS.inkSofter, fontSize: 11 }}
                          >
                            {n}
                          </span>
                          <span style={{ color: COLORS.ink, fontSize: 14 }}>{label}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Marquee strip */}
        <Marquee />
      </section>

      {/* Features as editorial entries */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
        <div className="grid md:grid-cols-12 gap-8 mb-12 fade-up">
          <div className="md:col-span-4">
            <div className="kicker mb-3">§ What it does</div>
            <hr className="rule mb-4" style={{ borderColor: COLORS.ink }} />
          </div>
          <div className="md:col-span-8">
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                fontWeight: 400,
                lineHeight: 1,
                letterSpacing: "-0.02em",
              }}
            >
              Three pieces. Three jobs.
              <br />
              <em style={{ fontStyle: "italic", color: COLORS.accent }}>
                Done well.
              </em>
            </h2>
          </div>
        </div>

        <div className="space-y-0">
          <FeatureRow
            number="01"
            title="A guide for your case"
            italicTitle="for your case"
            body="EU or non-EU, Madrid campus or Segovia campus. We generate a checklist that fits your specific path through the IE legalization process — not a one-size-fits-all template."
            cta="Generate my guide"
            onClick={() => go("guide")}
            tag="EX-18 · EX-17"
            delayClass="fade-up-d1"
          />
          <FeatureRow
            number="02"
            title="Appointment guidance"
            italicTitle="guidance"
            body="Direct links to the official portals. Tips on when slots tend to open in Madrid versus Segovia. Email alerts when activity spikes."
            cta="See appointments"
            onClick={() => go("appointments")}
            tag="Cita previa"
            delayClass="fade-up-d2"
          />
          <FeatureRow
            number="03"
            title="An assistant for the weird stuff"
            italicTitle="for the weird stuff"
            body="What if you do not have a rental contract? What does empadronamiento mean? Ask freely, get a clear answer in plain English."
            cta="Open the chat"
            onClick={() => go("chat")}
            tag="AI · NIE only"
            delayClass="fade-up-d3"
          />
        </div>
      </section>

      {/* Pull quote / closing zone */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20 fade-up">
        <div
          className="grid md:grid-cols-12 gap-8 py-14 px-6 sm:px-10"
          style={{
            background: COLORS.bgDeep,
            border: `1px solid ${COLORS.line}`,
          }}
        >
          <div className="md:col-span-8 md:col-start-3">
            <div className="kicker mb-4" style={{ color: COLORS.accent }}>
              Manifiesto
            </div>
            <p
              className="font-display"
              style={{
                fontSize: "clamp(1.4rem, 2.6vw, 2rem)",
                lineHeight: 1.25,
                fontWeight: 400,
                color: COLORS.ink,
              }}
            >
              <span
                className="font-display"
                style={{
                  fontStyle: "italic",
                  color: COLORS.accent,
                  fontSize: "1.4em",
                  lineHeight: 0.5,
                  marginRight: "0.05em",
                  display: "inline-block",
                  transform: "translateY(0.15em)",
                }}
              >
                &ldquo;
              </span>
              Spanish bureaucracy is not the problem. The lack of a clear,
              English, IE-specific map of it is. So we made the map.
              <span
                className="font-display"
                style={{
                  fontStyle: "italic",
                  color: COLORS.accent,
                  fontSize: "1.4em",
                  lineHeight: 0.5,
                  marginLeft: "0.05em",
                  display: "inline-block",
                  transform: "translateY(0.15em)",
                }}
              >
                &rdquo;
              </span>
            </p>
            <div className="mt-6 kicker">
              The NIE Guide editors · Madrid &amp; Segovia
            </div>
          </div>
        </div>
      </section>

      {/* Trust colophon */}
      <section
        className="border-t"
        style={{ borderColor: COLORS.line }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 grid sm:grid-cols-3 gap-8">
          <ColophonItem
            label="Independent"
            body="Not affiliated with the Spanish government. Always verify on official sources."
          />
          <ColophonItem
            label="Sourced"
            body="Forms link to inclusion.gob.es and policia.gob.es directly."
          />
          <ColophonItem
            label="Built by IE"
            body="Made by IE students who suffered through the Madrid and Segovia paths."
          />
        </div>
      </section>
    </div>
  );
}

function Marquee() {
  const items = [
    "EX-18",
    "EX-17",
    "MODELO 790 · 012",
    "EMPADRONAMIENTO",
    "CITA PREVIA",
    "TIE",
    "NIE",
    "TOMA DE HUELLAS",
    "Aluche",
    "Plaza Reina Doña Juana",
    "Sin pánico",
  ];
  const row = items.concat(items);
  return (
    <div
      className="overflow-hidden"
      style={{
        borderTop: `1px solid ${COLORS.line}`,
        borderBottom: `1px solid ${COLORS.line}`,
        background: COLORS.bgDeep,
      }}
    >
      <div
        className="flex gap-8 py-3 whitespace-nowrap"
        style={{
          animation: "marqueeScroll 50s linear infinite",
        }}
      >
        {row.map((it, i) => (
          <span
            key={i}
            className="font-mono inline-flex items-center gap-8"
            style={{
              fontSize: 12,
              color: COLORS.inkSoft,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            {it}
            <span style={{ color: COLORS.accent }}>✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marqueeScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}

function ColophonItem({ label, body }) {
  return (
    <div>
      <div className="kicker mb-2" style={{ color: COLORS.accent }}>
        {label}
      </div>
      <p className="text-sm" style={{ color: COLORS.ink, lineHeight: 1.55 }}>
        {body}
      </p>
    </div>
  );
}

function FeatureRow({
  number,
  title,
  italicTitle,
  body,
  cta,
  onClick,
  tag,
  delayClass = "",
}) {
  // Render title with the italic phrase as a flourish
  const titleParts = title.split(italicTitle);
  return (
    <div
      className={`flex flex-col md:flex-row gap-5 md:gap-10 py-10 group ${delayClass}`}
      style={{ borderTop: `1px solid ${COLORS.line}` }}
    >
      {/* Numeral */}
      <div className="flex-shrink-0 md:w-24 flex items-start">
        <span
          className="numeral"
          style={{
            fontSize: "clamp(3.5rem, 7vw, 6rem)",
          }}
        >
          {number}
        </span>
      </div>

      {/* Main content - flexes to fill */}
      <div className="flex-1 min-w-0">
        <h3
          className="font-display"
          style={{
            fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
            fontWeight: 400,
            lineHeight: 1.05,
            letterSpacing: "-0.015em",
          }}
        >
          {titleParts[0]}
          <em
            style={{
              fontStyle: "italic",
              color: COLORS.accent,
              fontWeight: 400,
            }}
          >
            {italicTitle}
          </em>
          {titleParts[1] || ""}
        </h3>
        <p
          className="mt-3 max-w-xl"
          style={{
            color: COLORS.inkSoft,
            fontSize: "1rem",
            lineHeight: 1.6,
          }}
        >
          {body}
        </p>
      </div>

      {/* Right rail: tag + cta */}
      <div className="flex-shrink-0 md:w-44 flex flex-row md:flex-col items-start md:items-end justify-between md:justify-start gap-3 md:gap-6">
        <span
          className="font-mono whitespace-nowrap"
          style={{
            fontSize: 11,
            color: COLORS.inkSofter,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {tag}
        </span>
        <button
          onClick={onClick}
          className="nie-btn cta-btn inline-flex items-center gap-2 text-sm whitespace-nowrap"
          style={{ color: COLORS.accent, fontWeight: 600 }}
        >
          <span style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
            {cta}
          </span>
          <span className="cta-arrow"><ArrowRight size={14} /></span>
        </button>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, body, cta, onClick, delayClass = "" }) {
  // Kept for backwards compatibility but no longer used directly.
  return (
    <div className={`nie-card p-6 flex flex-col h-full ${delayClass}`}>
      <div
        className="w-10 h-10 flex items-center justify-center mb-4"
        style={{ background: COLORS.bgDeep, color: COLORS.ink }}
      >
        {icon}
      </div>
      <h3 className="font-display text-2xl mb-2" style={{ fontWeight: 500 }}>
        {title}
      </h3>
      <p className="text-sm flex-1" style={{ color: COLORS.inkSoft, lineHeight: 1.6 }}>
        {body}
      </p>
      <button
        onClick={onClick}
        className="mt-5 text-sm inline-flex items-center gap-1 self-start nie-btn"
        style={{ color: COLORS.accent, fontWeight: 600 }}
      >
        {cta} <ArrowRight size={14} />
      </button>
    </div>
  );
}

function GuideRouter({ profile, setProfile, completed, setCompleted, guide, go, onCompleteAll }) {
  if (!profile) {
    return (
      <Questionnaire
        onComplete={(p) => {
          setProfile(p);
          setCompleted([]);
        }}
        go={go}
      />
    );
  }
  return (
    <Dashboard
      profile={profile}
      guide={guide}
      completed={completed}
      setCompleted={setCompleted}
      onReset={() => {
        setProfile(null);
        setCompleted([]);
      }}
      go={go}
      onCompleteAll={onCompleteAll}
    />
  );
}

function Questionnaire({ onComplete, go }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    citizenship: null,
    campus: null,
  });

  const questions = [
    {
      key: "citizenship",
      title: "Where is your citizenship from?",
      subtitle: "This changes which form you fill out and which path you take.",
      options: [
        { value: "eu", label: "EU, EEA, or Switzerland", hint: "You will register as a Union citizen and get the green NIE certificate." },
        { value: "non-eu", label: "Outside the EU", hint: "You will apply for a TIE residence card. Your NIE is printed on the card." },
      ],
    },
    {
      key: "campus",
      title: "Which IE campus?",
      subtitle: "The office and timing differ between Madrid and Segovia.",
      options: [
        { value: "madrid", label: "Madrid", hint: "IE Tower and the postgraduate campus." },
        { value: "segovia", label: "Segovia", hint: "Santa Cruz la Real, undergraduate programs." },
      ],
    },
  ];

  const current = questions[step];
  const selected = answers[current.key];

  const handleNext = () => {
    if (step < questions.length - 1) setStep(step + 1);
    else onComplete(answers);
  };

  const handleBack = () => {
    if (step === 0) go("home");
    else setStep(step - 1);
  };

  return (
    <section className="max-w-2xl mx-auto px-5 sm:px-8 pt-12 pb-16">
      {/* Progress bar editorial */}
      <div className="mb-10">
        <div className="kicker mb-3 flex items-center justify-between">
          <span>
            Question{" "}
            <span className="font-mono" style={{ color: COLORS.accent }}>
              {String(step + 1).padStart(2, "0")}
            </span>{" "}
            / {String(questions.length).padStart(2, "0")}
          </span>
          <span style={{ color: COLORS.inkSofter }}>
            {step === 0 ? "Citizenship" : "Campus"}
          </span>
        </div>
        <div
          className="h-[2px] flex"
          style={{ background: COLORS.line }}
        >
          <div
            className="h-full transition-all"
            style={{
              width: `${((step + 1) / questions.length) * 100}%`,
              background: COLORS.accent,
            }}
          />
        </div>
      </div>

      <div key={step} className="fade-up">
        <h1
          className="font-display mb-4"
          style={{
            fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
            fontWeight: 400,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
          }}
        >
          {current.title}
        </h1>
        <p className="text-base mb-10" style={{ color: COLORS.inkSoft, lineHeight: 1.55 }}>
          {current.subtitle}
        </p>

        <div>
          {current.options.map((opt, idx) => {
            const isSelected = selected === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => setAnswers({ ...answers, [current.key]: opt.value })}
                className="w-full text-left py-5 nie-btn group"
                style={{
                  borderTop: idx === 0 ? `1px solid ${COLORS.ink}` : `1px solid ${COLORS.line}`,
                  borderBottom:
                    idx === current.options.length - 1
                      ? `1px solid ${COLORS.ink}`
                      : "none",
                  background: isSelected ? COLORS.bgDeep : "transparent",
                  paddingLeft: 16,
                  paddingRight: 16,
                  transition: "background 0.2s ease",
                }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <span
                      className="font-mono"
                      style={{
                        color: isSelected ? COLORS.accent : COLORS.inkSofter,
                        fontSize: 11,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <div>
                      <div
                        className="font-display"
                        style={{
                          fontSize: "1.5rem",
                          fontWeight: 400,
                          lineHeight: 1.1,
                          color: isSelected ? COLORS.accent : COLORS.ink,
                          fontStyle: isSelected ? "italic" : "normal",
                          letterSpacing: "-0.015em",
                        }}
                      >
                        {opt.label}
                      </div>
                      {opt.hint && (
                        <div
                          className="text-sm mt-1"
                          style={{ color: COLORS.inkSoft, lineHeight: 1.5 }}
                        >
                          {opt.hint}
                        </div>
                      )}
                    </div>
                  </div>
                  <div
                    className="flex-shrink-0"
                    style={{
                      color: isSelected ? COLORS.accent : COLORS.inkSofter,
                      transition: "all 0.2s ease",
                    }}
                  >
                    {isSelected ? (
                      <span
                        className="font-display"
                        style={{
                          fontStyle: "italic",
                          fontSize: "1.5rem",
                          color: COLORS.accent,
                        }}
                      >
                        ✦
                      </span>
                    ) : (
                      <ArrowRight size={18} className="opacity-0 group-hover:opacity-100" style={{ transition: "opacity 0.2s" }} />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="text-sm inline-flex items-center gap-2 nie-btn font-mono"
            style={{
              color: COLORS.inkSoft,
              fontSize: 11,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <ArrowLeft size={14} />
            {step === 0 ? "Cancel" : "Back"}
          </button>
          <button
            onClick={handleNext}
            disabled={!selected}
            className="nie-btn inline-flex items-center gap-3 px-6 py-3.5 text-sm"
            style={{
              background: selected ? COLORS.ink : "transparent",
              color: selected ? COLORS.bg : COLORS.inkSofter,
              border: `1px solid ${selected ? COLORS.ink : COLORS.line}`,
              fontWeight: 600,
              borderRadius: 0,
              cursor: selected ? "pointer" : "not-allowed",
              letterSpacing: "0.02em",
            }}
          >
            <span>{step === questions.length - 1 ? "Generate my guide" : "Continue"}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}

function Dashboard({ profile, guide, completed, setCompleted, onReset, go, onCompleteAll }) {
  const [openId, setOpenId] = useState(guide[0]?.id);
  const [flourishId, setFlourishId] = useState(null);
  const flourishTimerRef = useRef(null);

  const toggleStep = (id) => {
    const wasCompleted = completed.includes(id);
    const next = wasCompleted ? completed.filter((x) => x !== id) : [...completed, id];
    setCompleted(next);

    if (!wasCompleted) {
      // Trigger flourish micro-animation on the numeral
      setFlourishId(id);
      if (flourishTimerRef.current) clearTimeout(flourishTimerRef.current);
      flourishTimerRef.current = setTimeout(() => setFlourishId(null), 700);

      // If this completion finishes the guide, trigger the overlay
      if (next.length === guide.length && onCompleteAll) {
        onCompleteAll();
      }
    }
  };

  const completedCount = guide.filter((s) => completed.includes(s.id)).length;
  const pct = Math.round((completedCount / guide.length) * 100);
  const nextStep = guide.find((s) => !completed.includes(s.id));

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-20">
      {/* Editorial header */}
      <div className="mb-12 fade-up">
        <div className="kicker mb-4 flex items-center gap-3">
          <span style={{ color: COLORS.accent }}>§</span>
          <span>Your guide</span>
          <span style={{ color: COLORS.line }}>·</span>
          <span className="font-mono">№ {profile.citizenship === "eu" ? "EU/EX-18" : "NON-EU/EX-17"}</span>
        </div>
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 400,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
          }}
        >
          {profile.citizenship === "eu" ? "EU citizen," : "Non-EU citizen,"}
          <br />
          <em style={{ fontStyle: "italic", color: COLORS.accent }}>
            IE {capitalize(profile.campus)}.
          </em>
        </h1>
        <p
          className="mt-5 max-w-xl"
          style={{ color: COLORS.inkSoft, lineHeight: 1.55 }}
        >
          {guide.length} steps tailored to your case. Tick them off as you go. Tap any row to expand.
        </p>
      </div>

      {/* Slim progress strip + start over */}
      <div
        className="fade-up-d1 mb-12 flex items-center justify-between gap-4 py-3"
        style={{
          borderTop: `1px solid ${COLORS.line}`,
          borderBottom: `1px solid ${COLORS.line}`,
        }}
      >
        <div className="flex-1 max-w-md flex items-center gap-3">
          <span
            className="font-mono"
            style={{
              fontSize: 11,
              color: COLORS.inkSoft,
              letterSpacing: "0.08em",
              minWidth: "5em",
            }}
          >
            {String(pct).padStart(2, "0")}%
          </span>
          <div className="h-[2px] flex-1" style={{ background: COLORS.line }}>
            <div
              className="h-full transition-all"
              style={{
                width: `${pct}%`,
                background: COLORS.accent,
              }}
            />
          </div>
        </div>
        <button
          onClick={onReset}
          className="text-sm nie-btn font-mono"
          style={{
            color: COLORS.inkSoft,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontSize: 11,
            textDecoration: "underline",
            textUnderlineOffset: 3,
          }}
        >
          Start over
        </button>
      </div>

      {/* Steps as editorial entries */}
      <div>
        {guide.map((step, idx) => {
          const done = completed.includes(step.id);
          const open = openId === step.id;
          const num = String(idx + 1).padStart(2, "0");
          return (
            <div
              key={step.id}
              id={`step-${step.id}`}
              className="fade-up-d2"
              style={{
                borderTop: idx === 0 ? `1px solid ${COLORS.ink}` : `1px solid ${COLORS.line}`,
                background: done ? COLORS.bgDeep : "transparent",
                transition: "background 0.3s ease",
              }}
            >
              <div className="grid grid-cols-12 gap-3 sm:gap-6 py-6 sm:py-7 items-start">
                {/* Numeral */}
                <div className="col-span-2 sm:col-span-2 flex items-start gap-2">
                  <button
                    onClick={() => setOpenId(open ? null : step.id)}
                    className="numeral nie-btn numeral-tilt"
                    style={{
                      fontSize: "clamp(2.5rem, 5vw, 4rem)",
                      color: done ? COLORS.moss : COLORS.accent,
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "color 350ms cubic-bezier(0.2, 0.7, 0.2, 1)",
                    }}
                  >
                    {num}
                  </button>
                  {flourishId === step.id && (
                    <span
                      className="font-display flourish-pulse"
                      style={{
                        fontStyle: "italic",
                        color: COLORS.moss,
                        fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
                        lineHeight: 1,
                        marginTop: "0.2em",
                      }}
                    >
                      ✦
                    </span>
                  )}
                </div>

                {/* Title and description */}
                <div className="col-span-8 sm:col-span-8">
                  <button
                    onClick={() => setOpenId(open ? null : step.id)}
                    className="text-left w-full"
                  >
                    {step.short && (
                      <div
                        className="font-mono mb-1"
                        style={{
                          color: COLORS.inkSofter,
                          fontSize: 11,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        {step.short}
                      </div>
                    )}
                    <h3
                      className="font-display"
                      style={{
                        fontSize: "clamp(1.4rem, 2.6vw, 2rem)",
                        fontWeight: 400,
                        lineHeight: 1.05,
                        letterSpacing: "-0.015em",
                        color: done ? COLORS.inkSoft : COLORS.ink,
                        transition: "color 0.4s ease",
                      }}
                    >
                      <span className={`step-title-text${done ? " done" : ""}`}>
                        {step.title}
                      </span>
                    </h3>
                  </button>
                </div>

                {/* Toggle complete */}
                <div className="col-span-2 sm:col-span-2 flex items-start justify-end">
                  <button
                    onClick={() => toggleStep(step.id)}
                    className="nie-btn flex items-center gap-2"
                    style={{
                      color: done ? COLORS.moss : COLORS.inkSoft,
                    }}
                    aria-label="Mark complete"
                  >
                    {done ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                  </button>
                </div>
              </div>

              <div className={`step-expand${open ? " open" : ""}`}>
                <div className="step-expand-track">
                  <div className="step-expand-inner grid grid-cols-12 gap-3 sm:gap-6 pb-8">
                    <div className="col-span-12 sm:col-start-3 sm:col-span-9">
                    <p
                      style={{
                        color: COLORS.ink,
                        lineHeight: 1.6,
                        fontSize: "1.05rem",
                      }}
                    >
                      {step.description}
                    </p>

                    {step.docs && step.docs.length > 0 && (
                      <Block label="Bring with you">
                        <ul>
                          {step.docs.map((d, i) => (
                            <li
                              key={i}
                              className="py-2 flex items-start gap-3"
                              style={{
                                borderTop: i === 0 ? `1px solid ${COLORS.line}` : `1px solid ${COLORS.lineSoft}`,
                              }}
                            >
                              <span
                                className="font-mono"
                                style={{
                                  color: COLORS.inkSofter,
                                  fontSize: 11,
                                  marginTop: 4,
                                  letterSpacing: "0.08em",
                                  flexShrink: 0,
                                }}
                              >
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span style={{ fontSize: "0.95rem" }}>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </Block>
                    )}

                    {step.forms && step.forms.length > 0 && (
                      <Block label="Forms and links">
                        <div>
                          {step.forms.map((f, i) => (
                            <a
                              key={i}
                              href={f.url}
                              target="_blank"
                              rel="noreferrer"
                              className="py-3 flex items-start gap-3 group nie-btn"
                              style={{
                                color: COLORS.accent,
                                fontWeight: 500,
                                borderTop: i === 0 ? `1px solid ${COLORS.line}` : `1px solid ${COLORS.lineSoft}`,
                              }}
                            >
                              <ExternalLink size={14} style={{ marginTop: 4, flexShrink: 0 }} />
                              <div>
                                <div style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
                                  {f.name}
                                </div>
                                {f.note && (
                                  <div
                                    className="text-xs mt-1"
                                    style={{ color: COLORS.inkSoft, fontWeight: 400 }}
                                  >
                                    {f.note}
                                  </div>
                                )}
                              </div>
                            </a>
                          ))}
                        </div>
                      </Block>
                    )}

                    {step.tips && step.tips.length > 0 && (
                      <Block label="Tips">
                        <ul>
                          {step.tips.map((t, i) => (
                            <li
                              key={i}
                              className="py-2 flex items-start gap-3"
                              style={{
                                borderTop: i === 0 ? `1px solid ${COLORS.line}` : `1px solid ${COLORS.lineSoft}`,
                              }}
                            >
                              <span
                                style={{
                                  color: COLORS.accent,
                                  fontFamily: "'Instrument Serif', serif",
                                  fontStyle: "italic",
                                  fontSize: "1.2rem",
                                  lineHeight: 1,
                                  marginTop: 0,
                                  flexShrink: 0,
                                }}
                              >
                                ✦
                              </span>
                              <span style={{ fontSize: "0.95rem", lineHeight: 1.55 }}>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </Block>
                    )}

                    {step.warnings && step.warnings.length > 0 && (
                      <Block label="Watch out">
                        {step.warnings.map((w, i) => (
                          <div
                            key={i}
                            className="p-4 mt-2 flex items-start gap-3"
                            style={{
                              background: COLORS.ochreSoft,
                              borderLeft: `2px solid ${COLORS.ochre}`,
                            }}
                          >
                            <AlertTriangle
                              size={14}
                              style={{ color: COLORS.ochre, marginTop: 3, flexShrink: 0 }}
                            />
                            <span style={{ fontSize: "0.95rem", lineHeight: 1.55, color: COLORS.ink }}>
                              {w}
                            </span>
                          </div>
                        ))}
                      </Block>
                    )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div style={{ borderTop: `1px solid ${COLORS.ink}` }} />
      </div>

      <div className="mt-10 flex flex-wrap gap-3 justify-between items-center">
        <button
          onClick={() => go("appointments")}
          className="nie-btn cta-btn inline-flex items-center gap-3 px-5 py-3 text-sm"
          style={{
            background: COLORS.ink,
            color: COLORS.bg,
            fontWeight: 600,
            borderRadius: 0,
          }}
        >
          <Calendar size={14} />
          Book an appointment
        </button>
        <button
          onClick={() => go("chat")}
          className="nie-btn cta-btn inline-flex items-center gap-3 px-5 py-3 text-sm"
          style={{
            background: "transparent",
            color: COLORS.ink,
            border: `1px solid ${COLORS.ink}`,
            fontWeight: 500,
            borderRadius: 0,
          }}
        >
          <MessageCircle size={14} />
          Ask a question about a step
        </button>
      </div>

      {nextStep && completedCount > 0 && completedCount < guide.length && (
        <TodayPanel
          step={nextStep}
          stepNumber={guide.findIndex((s) => s.id === nextStep.id) + 1}
          totalSteps={guide.length}
          onJump={() => {
            setOpenId(nextStep.id);
            const el = document.getElementById(`step-${nextStep.id}`);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
          }}
        />
      )}
    </section>
  );
}

function Block({ label, children }) {
  return (
    <div className="mt-8">
      <div className="kicker mb-1" style={{ color: COLORS.accent }}>
        § {label}
      </div>
      {children}
    </div>
  );
}

function TodayPanel({ step, stepNumber, totalSteps, onJump }) {
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Slide in after a beat so it does not steal focus on page load
    const t = setTimeout(() => setVisible(true), 600);
    return () => clearTimeout(t);
  }, []);

  if (dismissed) return null;

  return (
    <div
      className="fixed z-30"
      style={{
        right: 24,
        bottom: 24,
        maxWidth: "min(420px, calc(100vw - 32px))",
        transform: visible ? "translateY(0)" : "translateY(120%)",
        transition: "transform 600ms cubic-bezier(0.2, 0.7, 0.2, 1)",
      }}
    >
      <div
        style={{
          background: COLORS.ink,
          color: COLORS.bg,
          padding: "16px 18px",
          borderLeft: `3px solid ${COLORS.accent}`,
          boxShadow: "0 12px 40px rgba(28, 20, 16, 0.18)",
        }}
      >
        <div className="flex items-start justify-between gap-3 mb-1">
          <div
            className="font-mono"
            style={{
              color: COLORS.accent,
              fontSize: 10,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            ↳ Próximo paso · {String(stepNumber).padStart(2, "0")}/{String(totalSteps).padStart(2, "0")}
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="nie-btn"
            style={{ color: COLORS.inkSofter, marginTop: -2 }}
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
        <button
          onClick={onJump}
          className="text-left w-full nie-btn"
        >
          <div
            className="font-display"
            style={{
              fontStyle: "italic",
              fontSize: "1.5rem",
              lineHeight: 1.1,
              letterSpacing: "-0.015em",
              color: COLORS.bg,
            }}
          >
            {step.title}
          </div>
          {step.short && (
            <div
              className="font-mono mt-1"
              style={{
                fontSize: 11,
                color: COLORS.inkSofter,
                letterSpacing: "0.08em",
              }}
            >
              {step.short}
            </div>
          )}
          <div
            className="mt-3 inline-flex items-center gap-2"
            style={{
              fontSize: 12,
              color: COLORS.accent,
              fontWeight: 600,
              letterSpacing: "0.02em",
            }}
          >
            <span style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
              Open this step
            </span>
            <ArrowRight size={12} />
          </div>
        </button>
      </div>
    </div>
  );
}

function CompletionOverlay({ profile, guide, onClose }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 50);
    const t2 = setTimeout(() => setPhase(2), 900);
    const t3 = setTimeout(() => onClose(), 5500);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const downloadChecklist = () => {
    const lines = [
      "NIE GUIDE — COMPLETED CHECKLIST",
      `Profile: ${profile?.citizenship === "eu" ? "EU citizen" : "Non-EU citizen"}, IE ${capitalize(profile?.campus || "")}`,
      "",
      ...(guide || []).map((s, i) => `${String(i + 1).padStart(2, "0")}. [DONE] ${s.title}${s.short ? ` (${s.short})` : ""}`),
      "",
      "Sin pánico. Lo lograste.",
      "",
      "Generated by NIE Guide · niguide.local",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nie-guide-checklist.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
      style={{
        background: phase >= 1 ? "rgba(28, 20, 16, 0.92)" : "rgba(28, 20, 16, 0)",
        backdropFilter: phase >= 1 ? "blur(8px)" : "blur(0px)",
        transition: "background 700ms ease, backdrop-filter 700ms ease",
        cursor: "pointer",
      }}
    >
      <div
        className="text-center px-6"
        onClick={(e) => e.stopPropagation()}
        style={{ cursor: "default" }}
      >
        {phase >= 1 && (
          <div
            className="mark-draw"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: "italic",
              color: COLORS.accent,
              fontSize: "clamp(8rem, 18vw, 14rem)",
              lineHeight: 1,
              marginBottom: "0.2em",
            }}
          >
            ✦
          </div>
        )}
        {phase >= 2 && (
          <div className="fade-up">
            <div
              className="kicker mb-3"
              style={{ color: COLORS.accent, justifyContent: "center" }}
            >
              ↳ Edición 2026 · Completed
            </div>
            <h2
              className="font-display"
              style={{
                fontStyle: "italic",
                color: COLORS.bg,
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                lineHeight: 1,
                letterSpacing: "-0.02em",
                fontWeight: 400,
              }}
            >
              Sin pánico.
              <br />
              <span style={{ color: COLORS.accent }}>Lo lograste.</span>
            </h2>
            <p
              className="mt-6 max-w-md mx-auto"
              style={{
                color: COLORS.bg,
                opacity: 0.7,
                fontSize: "0.95rem",
                lineHeight: 1.55,
              }}
            >
              All {guide?.length || 0} steps complete. Your NIE journey is
              officially through the bureaucracy. Take a screenshot, breathe,
              maybe go for a coffee.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <button
                onClick={downloadChecklist}
                className="nie-btn cta-btn inline-flex items-center gap-3 px-6 py-3.5 text-sm"
                style={{
                  background: COLORS.accent,
                  color: COLORS.bg,
                  fontWeight: 600,
                  borderRadius: 0,
                  letterSpacing: "0.02em",
                }}
              >
                <FileText size={14} />
                <span>Download checklist</span>
              </button>
              <button
                onClick={onClose}
                className="nie-btn inline-flex items-center gap-3 px-6 py-3.5 text-sm"
                style={{
                  background: "transparent",
                  color: COLORS.bg,
                  border: `1px solid ${COLORS.bg}`,
                  fontWeight: 500,
                  borderRadius: 0,
                }}
              >
                Close
              </button>
            </div>
            <div
              className="mt-8 font-mono"
              style={{
                fontSize: 10,
                color: COLORS.inkSofter,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Press ESC or click anywhere to close
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Appointments({ email, setEmail, emailSubscribed, setEmailSubscribed }) {
  const [input, setInput] = useState(email);
  const [showThanks, setShowThanks] = useState(false);

  const subscribe = async () => {
    if (!input || !input.includes("@")) return;
    setEmail(input);
    setEmailSubscribed(true);
    await safeSet(STORAGE_KEYS.email, input);
    setShowThanks(true);
    setTimeout(() => setShowThanks(false), 3000);
  };

  const unsubscribe = async () => {
    setEmail("");
    setEmailSubscribed(false);
    setInput("");
    await safeDelete(STORAGE_KEYS.email);
  };

  return (
    <section className="max-w-4xl mx-auto px-5 sm:px-8 pt-12 pb-20">
      <div className="mb-12 fade-up">
        <div className="kicker mb-4 flex items-center gap-3">
          <span style={{ color: COLORS.accent }}>§</span>
          <span>Appointments</span>
          <span style={{ color: COLORS.line }}>·</span>
          <span className="font-mono">CITA PREVIA</span>
        </div>
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(2.75rem, 6.5vw, 5rem)",
            fontWeight: 400,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
          }}
        >
          Booking the
          <br />
          <em style={{ fontStyle: "italic", color: COLORS.accent }}>cita previa.</em>
        </h1>
        <p className="text-base mt-5 max-w-xl" style={{ color: COLORS.ink, lineHeight: 1.6 }}>
          We do not book appointments for you. Doing so would violate the
          official portal's terms. We point you to the right place and tell
          you when to try.
        </p>
      </div>

      <div className="flex flex-col">
        {/* Portal section */}
        <div
          className="fade-up-d1 py-10"
          style={{ borderTop: `1px solid ${COLORS.ink}` }}
        >
          <div className="kicker mb-3 flex items-center gap-2" style={{ color: COLORS.accent }}>
            <span>№.01</span>
            <span style={{ color: COLORS.inkSofter }}>· Official portal</span>
          </div>
          <h3
            className="font-display mb-4"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.4rem)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.015em",
              maxWidth: "20ch",
            }}
          >
            The single portal for everything.
          </h3>
          <p className="text-sm mb-5 max-w-xl" style={{ color: COLORS.inkSoft, lineHeight: 1.6 }}>
            Cita previa for foreigners' offices, police stations, and
            certificate pickup all flow through this single portal.
          </p>
          <a
            href="https://icp.administracionelectronica.gob.es/icpplus/index.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm nie-btn font-mono break-all"
            style={{
              color: COLORS.accent,
              fontWeight: 500,
              fontSize: 12,
              letterSpacing: "0.04em",
            }}
          >
            <ExternalLink size={14} className="flex-shrink-0" />
            <span style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
              icp.administracionelectronica.gob.es
            </span>
          </a>

          <div className="mt-8 max-w-2xl">
            <div className="kicker mb-3" style={{ color: COLORS.accent }}>
              § How to book
            </div>
            <ol>
              {[
                "Choose your province (Madrid or Segovia).",
                "Pick the procedure: Certificados UE for EU citizens, Toma de huellas (TIE) for non-EU.",
                "Enter your passport or NIE if you have one.",
                "If no slots are visible, refresh. They appear at random throughout the day.",
              ].map((step, i) => (
                <li
                  key={i}
                  className="py-3 flex items-start gap-4"
                  style={{
                    borderTop: `1px solid ${i === 0 ? COLORS.line : COLORS.lineSoft}`,
                    borderBottom: i === 3 ? `1px solid ${COLORS.line}` : "none",
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      color: COLORS.accent,
                      fontSize: 11,
                      letterSpacing: "0.08em",
                      marginTop: 4,
                      flexShrink: 0,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span style={{ fontSize: "0.95rem", lineHeight: 1.5 }}>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Alerts section */}
        <div
          className="fade-up-d2 py-10"
          style={{ borderTop: `1px solid ${COLORS.ink}` }}
        >
          <div className="kicker mb-3 flex items-center gap-2" style={{ color: COLORS.accent }}>
            <span>№.02</span>
            <span style={{ color: COLORS.inkSofter }}>· Alerts</span>
          </div>
          <h3
            className="font-display mb-4"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.4rem)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.015em",
              maxWidth: "16ch",
            }}
          >
            <em style={{ fontStyle: "italic", color: COLORS.accent }}>Get pinged</em>{" "}
            when slots open.
          </h3>
          <p className="text-sm mb-6 max-w-xl" style={{ color: COLORS.inkSoft, lineHeight: 1.6 }}>
            Subscribe to get an email when we see indicators that the system
            is releasing new appointments.
          </p>

          {emailSubscribed ? (
            <div className="max-w-md">
              <div
                className="p-4 mb-4 flex items-start gap-3"
                style={{
                  background: COLORS.mossSoft,
                  borderLeft: `2px solid ${COLORS.moss}`,
                }}
              >
                <CheckCircle2 size={16} style={{ color: COLORS.moss, marginTop: 2, flexShrink: 0 }} />
                <div className="text-sm min-w-0">
                  <div style={{ fontWeight: 600, color: COLORS.ink }}>
                    You are subscribed
                  </div>
                  <div className="font-mono mt-0.5 break-all" style={{ color: COLORS.ink, fontSize: 12 }}>
                    {email}
                  </div>
                </div>
              </div>
              <button
                onClick={unsubscribe}
                className="text-sm nie-btn font-mono"
                style={{
                  color: COLORS.inkSoft,
                  fontSize: 11,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  textDecoration: "underline",
                  textUnderlineOffset: 3,
                }}
              >
                Unsubscribe
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2 max-w-md">
              <input
                type="email"
                placeholder="you@ie.edu"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="px-0 py-3 text-sm outline-none font-mono w-full"
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: `1px solid ${COLORS.ink}`,
                  color: COLORS.ink,
                  fontSize: 14,
                }}
              />
              <button
                onClick={subscribe}
                className="nie-btn cta-btn px-4 py-3 mt-3 text-sm inline-flex items-center justify-center gap-2 self-start"
                style={{
                  background: COLORS.ink,
                  color: COLORS.bg,
                  fontWeight: 600,
                  borderRadius: 0,
                  minWidth: 200,
                }}
              >
                <Mail size={14} />
                Subscribe to alerts
              </button>
              {showThanks && (
                <div
                  className="text-xs fade-up font-mono"
                  style={{ color: COLORS.moss, letterSpacing: "0.08em" }}
                >
                  ✓ SUBSCRIBED
                </div>
              )}
              <p className="text-xs mt-3" style={{ color: COLORS.inkSoft }}>
                You can unsubscribe at any time. We never share your email.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Warning */}
      <div
        className="mt-12 fade-up-d3 grid grid-cols-12 gap-4 p-6 sm:p-8"
        style={{
          background: COLORS.ochreSoft,
          borderLeft: `3px solid ${COLORS.ochre}`,
        }}
      >
        <div className="col-span-12 sm:col-span-3">
          <div className="kicker flex items-center gap-2" style={{ color: COLORS.ochre }}>
            <AlertTriangle size={12} />
            <span>Heads up</span>
          </div>
        </div>
        <div className="col-span-12 sm:col-span-9">
          <p
            className="font-display"
            style={{
              fontSize: "1.3rem",
              lineHeight: 1.3,
              color: COLORS.ink,
              fontWeight: 400,
            }}
          >
            Avoid sites that offer to{" "}
            <em style={{ fontStyle: "italic", color: COLORS.accent }}>
              "guarantee"
            </em>{" "}
            appointments for a fee.
          </p>
          <p className="text-sm mt-3" style={{ color: COLORS.ink, lineHeight: 1.6 }}>
            The official portal forbids resale, and bookings made this way can
            be cancelled on the day. Stick to the official link above.
          </p>
        </div>
      </div>
    </section>
  );
}

function Chat({ messages, setMessages, profile }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    const profileNote = profile
      ? `\n\nThe user's situation: ${profile.citizenship === "eu" ? "EU/EEA citizen" : "non-EU citizen"}, IE University student at the ${capitalize(profile.campus)} campus.`
      : "";

    const system = `You are the NIE Guide assistant, helping IE University students in Madrid and Segovia understand the NIE (Número de Identidad de Extranjero) and TIE process in Spain.

Rules:
- Answer only questions related to NIE, TIE, empadronamiento, cita previa, Spanish residency paperwork, IE-specific logistics around legalization, and related bureaucracy.
- If asked about anything unrelated, politely steer back: "I focus on NIE-related questions for IE students. Ask me about forms, appointments, documents, or offices."
- Use simple English. Avoid legal jargon. If you must use a Spanish term, explain it once.
- Be warm, calm, and reassuring. Bureaucracy is stressful, especially for new arrivals.
- Use short paragraphs. Use bullet lists for steps or document lists.
- Tailor answers to IE students at the Madrid and Segovia campuses. Mention IE Student Services as the source for enrollment certificates when relevant.
- Do not invent specific URLs or office addresses you are not sure about. If unsure, point users to extranjeros.inclusion.gob.es or the cita previa portal.
- End substantive answers with a brief reminder that requirements can change and to verify on official sources.${profileNote}`;

    try {
      const apiMessages = next.map((m) => ({ role: m.role, content: m.content }));
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system,
          messages: apiMessages,
        }),
      });
      const data = await response.json();
      const reply =
        data?.reply ||
        "Sorry, I could not generate a response. Please try again.";
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "There was a problem reaching the assistant. Please check your connection and try again.",
        },
      ]);
    }
    setLoading(false);
  };

  const examples = [
    "What is empadronamiento and do I really need it?",
    "Can I book a cita previa without a passport number?",
    "I am from outside the EU. How is my process different?",
    "I do not have a rental contract. What can I do?",
  ];

  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-12 pb-16">
      <div className="mb-10 fade-up">
        <div className="kicker mb-4 flex items-center gap-3">
          <span style={{ color: COLORS.accent }}>§</span>
          <span>Assistant</span>
          <span style={{ color: COLORS.line }}>·</span>
          <span className="font-mono">AI · NIE only</span>
        </div>
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(2.75rem, 6.5vw, 5rem)",
            fontWeight: 400,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
          }}
        >
          Ask <em style={{ fontStyle: "italic", color: COLORS.accent }}>freely.</em>
        </h1>
        <p className="text-base mt-5 max-w-xl" style={{ color: COLORS.ink, lineHeight: 1.6 }}>
          Trained on the NIE process for IE students at Madrid and Segovia.
          Answers in plain English. If you are stuck on a step, describe what
          you have done so far and what you are seeing.
        </p>
      </div>

      <div
        className="flex flex-col"
        style={{
          height: "min(70vh, 640px)",
          borderTop: `1px solid ${COLORS.ink}`,
          borderBottom: `1px solid ${COLORS.ink}`,
        }}
      >
        <div ref={scrollRef} className="flex-1 overflow-y-auto py-5 sm:py-6 scrollbar-thin">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="kicker mb-3" style={{ color: COLORS.accent }}>
                Try one of these
              </div>
              <p
                className="font-display max-w-md mb-8"
                style={{
                  color: COLORS.ink,
                  fontSize: "1.25rem",
                  lineHeight: 1.35,
                }}
              >
                Ask anything about the NIE process. <em style={{ fontStyle: "italic", color: COLORS.accent }}>No question is too small.</em>
              </p>
              <div className="flex flex-col w-full max-w-lg">
                {examples.map((ex, i) => (
                  <button
                    key={i}
                    onClick={() => setInput(ex)}
                    className="nie-btn text-left text-sm px-2 py-3.5 flex items-center gap-3 group"
                    style={{
                      borderTop: i === 0 ? `1px solid ${COLORS.line}` : `1px solid ${COLORS.lineSoft}`,
                      borderBottom: i === examples.length - 1 ? `1px solid ${COLORS.line}` : "none",
                      color: COLORS.ink,
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{
                        color: COLORS.inkSofter,
                        fontSize: 11,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1">{ex}</span>
                    <ArrowRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100"
                      style={{ color: COLORS.accent, transition: "opacity 0.2s" }}
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {messages.map((m, i) => (
                <ChatBubble key={i} role={m.role} content={m.content} />
              ))}
              {loading && (
                <div className="flex gap-3 items-start">
                  <div
                    className="w-7 h-7 flex items-center justify-center flex-shrink-0"
                    style={{
                      background: COLORS.accent,
                      borderRadius: 0,
                    }}
                  >
                    <span
                      className="font-display"
                      style={{
                        fontStyle: "italic",
                        color: COLORS.bg,
                        fontSize: 14,
                        lineHeight: 1,
                      }}
                    >
                      ne
                    </span>
                  </div>
                  <div className="flex gap-1 pt-2">
                    <Dot delay="0s" />
                    <Dot delay="0.15s" />
                    <Dot delay="0.3s" />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div
          className="py-3 flex gap-3 items-end"
          style={{ borderTop: `1px solid ${COLORS.line}` }}
        >
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="Ask about a form, document, office, or step..."
            rows={1}
            className="flex-1 py-3 text-sm outline-none resize-none"
            style={{
              background: "transparent",
              border: "none",
              color: COLORS.ink,
              maxHeight: "120px",
              fontSize: 15,
            }}
          />
          <button
            onClick={send}
            disabled={!input.trim() || loading}
            className="nie-btn flex items-center justify-center w-11 h-11 flex-shrink-0"
            style={{
              background: input.trim() && !loading ? COLORS.accent : "transparent",
              color: input.trim() && !loading ? COLORS.bg : COLORS.inkSofter,
              cursor: input.trim() && !loading ? "pointer" : "not-allowed",
              border: input.trim() && !loading ? "none" : `1px solid ${COLORS.line}`,
              borderRadius: 0,
            }}
            aria-label="Send"
          >
            <Send size={16} />
          </button>
        </div>
      </div>

      <p className="mt-5 text-xs font-mono" style={{ color: COLORS.inkSoft, lineHeight: 1.6, letterSpacing: "0.04em" }}>
        ↳ The assistant gives general guidance. For your case, always confirm
        against inclusion.gob.es and policia.gob.es.
      </p>
    </section>
  );
}

function ChatBubble({ role, content }) {
  if (role === "user") {
    return (
      <div className="flex justify-end">
        <div
          className="max-w-[85%] px-4 py-2.5 rounded-2xl rounded-tr-sm text-sm"
          style={{
            background: COLORS.ink,
            color: COLORS.bg,
            lineHeight: 1.5,
            whiteSpace: "pre-wrap",
          }}
        >
          {content}
        </div>
      </div>
    );
  }
  return (
    <div className="flex gap-3 items-start">
      <div
        className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: COLORS.ink }}
      >
        <span className="font-display text-white text-sm" style={{ fontWeight: 600 }}>
          N
        </span>
      </div>
      <div
        className="max-w-[85%] text-sm"
        style={{ color: COLORS.ink, lineHeight: 1.6, whiteSpace: "pre-wrap" }}
      >
        {content}
      </div>
    </div>
  );
}

function Dot({ delay }) {
  return (
    <span
      className="w-1.5 h-1.5 rounded-full inline-block"
      style={{
        background: COLORS.inkSoft,
        animation: `nieBounce 0.9s ${delay} infinite ease-in-out`,
      }}
    />
  );
}

if (typeof document !== "undefined" && !document.getElementById("nie-bounce")) {
  const s = document.createElement("style");
  s.id = "nie-bounce";
  s.textContent = `@keyframes nieBounce { 0%, 80%, 100% { opacity: 0.3; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }`;
  if (typeof document !== "undefined") document.head.appendChild(s);
}

function About() {
  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-12 pb-20">
      <div className="fade-up">
        <div className="kicker mb-4 flex items-center gap-3">
          <span style={{ color: COLORS.accent }}>§</span>
          <span>About</span>
          <span style={{ color: COLORS.line }}>·</span>
          <span className="font-mono">Edición 2026</span>
        </div>
        <h1
          className="font-display mb-8"
          style={{
            fontSize: "clamp(3rem, 6.5vw, 5rem)",
            fontWeight: 400,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
          }}
        >
          Built because
          <br />
          <em style={{ fontStyle: "italic", color: COLORS.accent }}>
            we lived it.
          </em>
        </h1>

        <hr className="rule mb-8" style={{ borderColor: COLORS.ink }} />

        <p
          className="dropcap"
          style={{
            color: COLORS.ink,
            fontSize: "1.1rem",
            lineHeight: 1.65,
            fontWeight: 400,
          }}
        >
          NIE Guide started as a side project from a few IE students who spent
          too many hours refreshing the cita previa portal and figuring out
          which form actually applied to them. There was no central place that
          explained the process clearly in English, with detail specific to IE
          students at the Madrid and Segovia campuses.
        </p>
        <p
          className="text-base mt-5"
          style={{ color: COLORS.ink, lineHeight: 1.65 }}
        >
          So we made one. The guide branches on whether you are EU or non-EU
          and which campus you are at. The assistant answers IE-specific
          questions. The appointments page is honest about what it can and
          cannot do.
        </p>
        <p
          className="text-base mt-5"
          style={{ color: COLORS.ink, lineHeight: 1.65 }}
        >
          This is built for IE students. If you are at another university or
          in another city, the general information here may still help, but
          the office references and specific tips are calibrated for the
          Madrid and Segovia paths.
        </p>
      </div>

      {/* Disclaimer as editorial pull-out */}
      <div
        className="mt-12 fade-up-d1 grid grid-cols-12 gap-4 sm:gap-6 py-8"
        style={{
          borderTop: `1px solid ${COLORS.ink}`,
          borderBottom: `1px solid ${COLORS.line}`,
        }}
      >
        <div className="col-span-12 sm:col-span-3">
          <div className="kicker" style={{ color: COLORS.accent }}>
            ! Disclaimer
          </div>
        </div>
        <div className="col-span-12 sm:col-span-9">
          <p
            className="font-display"
            style={{
              fontSize: "1.4rem",
              lineHeight: 1.3,
              fontWeight: 400,
              color: COLORS.ink,
            }}
          >
            This website is not affiliated with the Spanish government, the
            <em
              style={{
                fontStyle: "italic",
                color: COLORS.accent,
                margin: "0 0.15em",
              }}
            >
              Ministerio del Interior,
            </em>
            the
            <em
              style={{
                fontStyle: "italic",
                color: COLORS.accent,
                margin: "0 0.15em",
              }}
            >
              Policía Nacional,
            </em>
            or any official body.
          </p>
          <p
            className="text-sm mt-4"
            style={{ color: COLORS.inkSoft, lineHeight: 1.6 }}
          >
            Information here is provided as guidance only and may not reflect
            the latest changes. Always confirm requirements against the
            official sources before submitting paperwork.
          </p>
        </div>
      </div>

      {/* Sources as editorial index */}
      <div className="mt-16 fade-up-d2">
        <div className="kicker mb-4 flex items-center gap-3">
          <span style={{ color: COLORS.accent }}>§</span>
          <span>Official sources</span>
        </div>
        <div>
          {[
            { name: "Ministerio de Inclusión, Seguridad Social y Migraciones", url: "https://extranjeros.inclusion.gob.es", code: "INCL" },
            { name: "Cita Previa portal", url: "https://icp.administracionelectronica.gob.es/icpplus/index.html", code: "CITA" },
            { name: "Modelo 790 código 012 (fees)", url: "https://sede.policia.gob.es/Tasa790_012/", code: "790" },
            { name: "Sede Electrónica de la Policía", url: "https://sede.policia.gob.es", code: "POL" },
          ].map((s, i) => (
            <a
              key={i}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="py-4 flex items-center justify-between nie-btn group"
              style={{
                borderTop: `1px solid ${COLORS.line}`,
                borderBottom: i === 3 ? `1px solid ${COLORS.line}` : "none",
              }}
            >
              <div className="flex items-center gap-4">
                <span
                  className="font-mono"
                  style={{
                    fontSize: 11,
                    color: COLORS.accent,
                    letterSpacing: "0.08em",
                    minWidth: "3.5em",
                  }}
                >
                  №.{s.code}
                </span>
                <span
                  className="font-display"
                  style={{ fontSize: "1.2rem", fontWeight: 400 }}
                >
                  {s.name}
                </span>
              </div>
              <ExternalLink size={14} style={{ color: COLORS.inkSoft }} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ go }) {
  return (
    <footer
      className="border-t mt-0"
      style={{ borderColor: COLORS.ink, background: COLORS.bgDeep }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 grid sm:grid-cols-12 gap-8">
        <div className="sm:col-span-5">
          <div className="flex items-baseline gap-2 mb-4">
            <span
              className="font-mono text-[10px]"
              style={{ color: COLORS.accent, letterSpacing: "0.1em" }}
            >
              №01
            </span>
            <span
              className="font-display text-2xl"
              style={{ fontWeight: 400, color: COLORS.ink }}
            >
              NIE
              <em
                style={{
                  fontStyle: "italic",
                  color: COLORS.accent,
                  marginLeft: "0.15em",
                }}
              >
                guide
              </em>
            </span>
          </div>
          <p className="text-sm" style={{ color: COLORS.ink, lineHeight: 1.6, maxWidth: "26em" }}>
            Independent guidance for IE University students navigating the NIE
            process in Madrid &amp; Segovia. <em className="flourish">Sin pánico.</em>
          </p>
        </div>
        <div className="sm:col-span-3">
          <div className="kicker mb-4" style={{ color: COLORS.accent }}>§ Index</div>
          <div className="flex flex-col gap-2.5">
            {[
              ["home", "Home", "01"],
              ["guide", "Get Your Guide", "02"],
              ["appointments", "Appointments", "03"],
              ["chat", "Assistant", "04"],
              ["about", "About", "05"],
            ].map(([id, label, n]) => (
              <button
                key={id}
                onClick={() => go(id)}
                className="text-sm text-left nie-btn flex items-center justify-between"
                style={{ color: COLORS.ink }}
              >
                <span>{label}</span>
                <span
                  className="font-mono"
                  style={{ color: COLORS.inkSofter, fontSize: 10 }}
                >
                  {n}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="sm:col-span-4">
          <div className="kicker mb-4" style={{ color: COLORS.accent }}>! Legal</div>
          <p className="text-xs" style={{ color: COLORS.inkSoft, lineHeight: 1.6 }}>
            Not affiliated with the Spanish government. Information is for
            guidance only and is not legal advice. Always check official
            sources.
          </p>
        </div>
      </div>
      <div
        className="border-t"
        style={{ borderColor: COLORS.line }}
      >
        <div
          className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 font-mono"
          style={{ fontSize: 10, color: COLORS.inkSofter, letterSpacing: "0.1em", textTransform: "uppercase" }}
        >
          <span>© NIE Guide · Edición 2026</span>
          <span>Madrid 40°25′N — Segovia 40°57′N</span>
          <span style={{ color: COLORS.accent }}>Sin pánico ✦</span>
        </div>
      </div>
    </footer>
  );
}
