"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Download,
  ExternalLink,
  ArrowLeft,
  Sparkles,
  GraduationCap,
  Briefcase,
  Layers,
} from "lucide-react";

type DocType = "resume" | "cv";

interface DocInfo {
  id: DocType;
  label: string;
  badge: string;
  pages: string;
  size: string;
  /** Month the PDF itself was made. */
  updated: { short: string; long: string };
  /** First page as an image, for phones (they render embedded PDFs poorly). */
  preview: string;
  filename: string;
  downloadName: string;
  tagline: string;
  description: string;
  bestFor: string;
  highlights: string[];
}

const DOCS: Record<DocType, DocInfo> = {
  resume: {
    id: "resume",
    label: "1-Page Resume",
    badge: "Industry / SWE",
    pages: "1 Page",
    size: "85 KB",
    updated: { short: "Nov 2026", long: "November 2026" },
    preview: "/resume-preview.webp",
    filename: "/resume.pdf",
    downloadName: "Devvrat_Hans_Resume.pdf",
    tagline: "Distilled single-page overview for technical recruiting and engineering teams.",
    description:
      "Concise single-page format highlighting production engineering, agentic AI, system architecture, and core credentials.",
    bestFor: "Tech Recruiters, SWE / AI Engineering Roles, Fast Review",
    highlights: [
      "B.Tech CSE at IIT Gandhinagar (CPI: 8.30, AIR 1505 JEE Adv, 99.65%ile JEE Main)",
      "Software Engineering Intern at an SF-based stealth startup (Rust, Axum, RAG, Case Management App, HITL)",
      "Development Intern at Trado (LEAN trading engine, backtesting to live trading, Connect by Trado)",
      "Accenture Innovation Challenge '26 Team Leader, National Top 10 (3,000+ teams) & PPO (ControlPlane.ai <10ms Rust proxy)",
      "Adani Finnovate Hackathon '25 Runner-Up (Gemini AI Invoice & Compliance Platform)",
      "YourCode (Open-Source Terminal Coding Agent & Local Execution Engine)",
    ],
  },
  cv: {
    id: "cv",
    label: "5-Page Master CV",
    badge: "Comprehensive / Academic",
    pages: "5 Pages",
    size: "56 KB",
    updated: { short: "Dec 2026", long: "December 2026" },
    preview: "/cv-preview.webp",
    filename: "/cv.pdf",
    downloadName: "Devvrat_Hans_CV.pdf",
    tagline: "Unabridged CDS-format academic and professional curriculum vitae.",
    description:
      "Complete historical record including all research projects, coursework, multiple internships, extensive project catalog, and leadership positions.",
    bestFor: "Academic Research, R&D Labs, Faculty Review, Deep Background Checks",
    highlights: [
      "All 4 Internships (SF stealth startup, Aback.ai, Trado LEAN Trading Engine, Curlsek Cybersecurity AI)",
      "Biomaterials AI Research with Prof. Mukesh Dhanka (RDKit, XGBoost ensembles, pgvector)",
      "Chess Chunking Research with Prof. Krishna Prasad Miyapuram (EMT pause analysis, Stockfish)",
      "6 Technical Projects + 6 Machine Learning Models + 5 Web Systems",
      "Full coursework catalog: 26 CS core, AI/Data Science, Mathematics & Management courses",
      "9 Positions of Responsibility (EII Senior Tech, SAC Webmaster, Amalthea, Tinkerers' Lab)",
    ],
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export default function ResumeViewer() {
  const [activeTab, setActiveTab] = useState<DocType>("resume");
  const doc = DOCS[activeTab];

  return (
    <div className="min-h-screen bg-canvas">
      <main className="pt-24 sm:pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-6">
          {/* Back link */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.4 }}
            className="mb-4 sm:mb-6"
          >
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-mute hover:text-ink-light transition-colors"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to portfolio</span>
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-hairline"
          >
            <div>
              <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-accent">
                Credentials
                <span className="h-px w-6 bg-current opacity-50" aria-hidden="true" />
                <span className="text-mute">updated {doc.updated.short}</span>
              </span>
              <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-ink-light">
                Resume &amp; Curriculum Vitae.
              </h1>
              <p className="mt-3 max-w-2xl text-[16px] text-body leading-relaxed">
                Choose the <strong>1-Page Resume</strong> for industry and engineering roles, or the{" "}
                <strong>5-Page Master CV</strong> for complete research and academic credentials.
              </p>
            </div>

            {/* Document Switcher Tabs */}
            <div role="tablist" aria-label="Document" className="inline-flex w-full sm:w-auto items-center p-1 border border-hairline bg-canvas-soft shrink-0">
              <button
                role="tab"
                aria-selected={activeTab === "resume"}
                onClick={() => setActiveTab("resume")}
                className={`flex min-h-11 flex-1 sm:flex-none justify-center items-center gap-2 px-3 py-2 text-[13px] sm:px-4 sm:text-sm font-medium transition-all cursor-pointer ${
                  activeTab === "resume"
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-body hover:text-ink-light hover:bg-canvas-soft-2"
                }`}
              >
                <Briefcase size={14} />
                <span>1-Page Resume</span>
                <span
                  className={`hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 border transition-all ${
                    activeTab === "resume"
                      ? "border-on-primary/25 bg-on-primary/10 text-on-primary font-semibold"
                      : "border-hairline-strong bg-canvas-soft-2 text-ink-light/80 font-medium"
                  }`}
                >
                  SWE
                </span>
              </button>

              <button
                role="tab"
                aria-selected={activeTab === "cv"}
                onClick={() => setActiveTab("cv")}
                className={`flex min-h-11 flex-1 sm:flex-none justify-center items-center gap-2 px-3 py-2 text-[13px] sm:px-4 sm:text-sm font-medium transition-all cursor-pointer ${
                  activeTab === "cv"
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-body hover:text-ink-light hover:bg-canvas-soft-2"
                }`}
              >
                <GraduationCap size={14} />
                <span>5-Page Master CV</span>
                <span
                  className={`hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 border transition-all ${
                    activeTab === "cv"
                      ? "border-on-primary/25 bg-on-primary/10 text-on-primary font-semibold"
                      : "border-hairline-strong bg-canvas-soft-2 text-ink-light/80 font-medium"
                  }`}
                >
                  Academic
                </span>
              </button>
            </div>
          </motion.div>

          {/* Action Toolbar */}
          <motion.div
            key={activeTab + "-bar"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-hairline bg-canvas-soft"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 border border-hairline bg-canvas flex items-center justify-center text-ink-light">
                <FileText size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-ink-light">{doc.label}</span>
                  <span className="whitespace-nowrap border border-hairline px-2 py-0.5 font-mono text-[11px] text-mute">
                    {doc.pages} &middot; {doc.size}
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] text-mute">{doc.tagline}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:shrink-0">
              <a
                href={doc.filename}
                download={doc.downloadName}
                className="flex min-h-11 flex-1 items-center justify-center gap-1.5 bg-primary px-4 py-2 text-sm text-on-primary sm:flex-none font-medium transition-colors hover:bg-accent hover:text-on-accent"
              >
                <Download size={13} />
                <span>Download PDF</span>
              </a>

              <a
                href={doc.filename}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 flex-1 items-center justify-center gap-1.5 border border-hairline-strong bg-canvas px-4 py-2 text-sm sm:flex-none font-medium text-ink-light transition-colors hover:border-ink-light"
              >
                <ExternalLink size={13} />
                <span>Open in Tab</span>
              </a>
            </div>
          </motion.div>

          {/* Embedded Viewer */}
          <div className="mt-6 border border-hairline overflow-hidden bg-canvas-soft card-elevated">
            <div className="p-3 sm:p-4 border-b border-hairline bg-canvas flex items-center justify-between text-xs text-mute font-mono">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent animate-pulse" />
                Preview: {doc.downloadName}
              </span>
              <span className="hidden sm:inline">Zoom &amp; search supported</span>
            </div>

            {/* Phones render embedded PDFs poorly, so show the first page as an image that opens the PDF. */}
            <a
              href={doc.filename}
              target="_blank"
              rel="noopener noreferrer"
              className="block sm:hidden"
            >
              <Image
                src={doc.preview}
                width={820}
                height={1160}
                alt={`First page of the ${doc.label}`}
                className="h-auto w-full"
                unoptimized
              />
              <span className="flex min-h-12 items-center justify-center gap-2 border-t border-hairline bg-canvas text-sm font-medium text-ink-light">
                <ExternalLink size={14} aria-hidden="true" />
                Open {doc.pages.toLowerCase()} PDF
              </span>
            </a>
            <div className="hidden sm:block w-full h-[78vh] min-h-[600px] max-h-[1100px] bg-canvas-soft-2">
              <iframe
                key={doc.filename}
                src={`${doc.filename}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`}
                title={`${doc.label} | Devvrat Hans`}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>

            <div className="p-4 border-t border-hairline bg-canvas flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-mute">
              <span>
                Having trouble previewing?{" "}
                <a
                  href={doc.filename}
                  download={doc.downloadName}
                  className="text-accent hover:underline font-medium"
                >
                  Click here to download {doc.downloadName}
                </a>
              </span>
              <span className="font-mono text-[11px]">Last updated: {doc.updated.long}</span>
            </div>
          </div>

          {/* Highlights & Scope Card */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 border border-hairline bg-canvas-soft p-6">
              <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wide">
                <Sparkles size={13} />
                <span>What&apos;s covered in this document</span>
              </div>
              <h3 className="mt-2 text-lg font-medium text-ink-light">Key Document Highlights</h3>
              <ul className="mt-4 space-y-2.5">
                {doc.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-body leading-relaxed">
                    <span className="font-mono text-accent text-xs mt-1">&rarr;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-hairline bg-canvas-soft p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-mute uppercase tracking-wide">
                  <Layers size={13} />
                  <span>Document Scope</span>
                </div>
                <h3 className="mt-2 text-base font-medium text-ink-light">Recommended For</h3>
                <p className="mt-2 text-sm text-body leading-relaxed">{doc.bestFor}</p>

                <div className="mt-6 pt-6 border-t border-hairline">
                  <div className="text-xs font-mono text-mute uppercase">Alternative Document</div>
                  <p className="mt-2 text-sm text-body leading-relaxed">
                    {activeTab === "resume"
                      ? "Looking for complete research papers, all 26 courses, or extracurriculars?"
                      : "Looking for a fast 1-page summary for standard SWE or AI screening?"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveTab(activeTab === "resume" ? "cv" : "resume");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="mt-6 min-h-11 w-full py-2 px-3 border border-hairline-strong bg-canvas text-sm font-medium text-ink-light hover:border-accent/50 hover:text-accent transition-all text-center cursor-pointer"
              >
                Switch to {activeTab === "resume" ? "5-Page Master CV" : "1-Page Resume"} &rarr;
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
