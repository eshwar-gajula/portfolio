"use client"

import { useParams } from "next/navigation"
import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Github, Target, Lightbulb, Wrench, AlertTriangle, CheckCircle } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MultiLanguageMatrix } from "@/components/backgrounds"
import { useAudio } from "@/components/audio-provider"
import { resumeData } from "@/src/data"

export default function CaseStudyDetailPage() {
  const params = useParams()
  const { playSound } = useAudio()
  const slug = params?.slug as string

  const project = resumeData.projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-12 sm:pt-16 pb-8 sm:pb-12 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Case Study Not Found</h1>
            <Link href="/case-studies" className="text-neon-primary hover:underline">
              Back to Case Studies
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen pt-8 sm:pt-12 pb-8 sm:pb-12 bg-background relative overflow-hidden">
        <MultiLanguageMatrix opacity={0.08} />

        <div className="container mx-auto px-4 relative z-10">
          <Link
            href="/case-studies"
            onClick={() => playSound("click")}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-neon-primary mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Case Studies
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <span className="px-3 py-1 text-xs font-mono bg-neon-primary/10 text-neon-primary rounded mb-4 inline-block">
                {project.category}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{project.name}</h1>
              <p className="text-muted-foreground text-lg">{project.description}</p>
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-surface/90 backdrop-blur border border-border rounded-lg p-6 mb-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-neon-primary" />
                <h2 className="text-xl font-bold font-mono">SUMMARY</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">{project.longDescription}</p>
            </motion.div>

            {/* Problem */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-surface/90 backdrop-blur border border-border rounded-lg p-6 mb-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-warning" />
                <h2 className="text-xl font-bold font-mono">PROBLEM</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {project.slug === "echa"
                  ? "Agentic engineering tools can become difficult to trust when model-generated actions lack clear permission boundaries, auditability, and verification. ECHA explores how to separate the user interface from controlled tool execution while keeping the project modular and inspectable."
                  : project.slug === "medintel"
                    ? "Long PDFs and scanned records make it difficult to locate specific facts. A fluent answer is not enough if the reader cannot verify its source. MedIntel explores retrieval-grounded document answers, with original page references and a not-found response when evidence is missing."
                    : project.category === "AI/ML"
                    ? "Building AI models often requires expensive cloud resources and complex infrastructure. The challenge was to create a solution that works within free-tier constraints while still delivering meaningful results."
                    : "Modern web applications need to be fast, responsive, and user-friendly. The challenge was to build a scalable solution that improves user experience while maintaining clean architecture."}
              </p>
            </motion.div>

            {/* Approach & Methodology */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-surface/90 backdrop-blur border border-border rounded-lg p-6 mb-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-neon-primary" />
                <h2 className="text-xl font-bold font-mono">APPROACH & METHODOLOGY</h2>
              </div>
              <ul className="space-y-3">
                {project.highlights.slice(0, 3).map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-neon-primary font-mono text-sm mt-0.5">{`0${i + 1}`}</span>
                    <span className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {project.slug === "echa" && (
              <section className="bg-surface/90 border border-neon-primary/40 rounded-lg p-6 mb-6" aria-labelledby="echa-architecture-title">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-5 h-5 text-neon-primary" aria-hidden="true" />
                  <h2 id="echa-architecture-title" className="text-xl font-bold font-mono">ECHA_ARCHITECTURE</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <article className="rounded-lg border border-border p-4">
                    <h3 className="font-semibold mb-2">ECHA Agent</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Planned orchestration layer for local-LLM-assisted planning, controlled tool selection, filesystem and terminal workflows, permissions, memory, audit trails, and verification.
                    </p>
                  </article>
                  <article className="rounded-lg border border-border p-4">
                    <h3 className="font-semibold mb-2">ECHA Shell</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Desktop interface built with Tauri, Rust, React, and TypeScript, intended to provide a unified operator UI for the agent and related engineering tools.
                    </p>
                  </article>
                </div>
                <div className="mt-4">
                  <h3 className="font-semibold mb-2">Engineering decisions</h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                    <li>Keep tool execution behind an explicit registry instead of allowing unrestricted model-generated commands.</li>
                    <li>Separate the desktop interface from agent orchestration so components can be tested and evolved independently.</li>
                    <li>Design permission checks, logging, and verification as first-class workflows rather than post-processing.</li>
                  </ul>
                </div>
                <p className="mt-4 text-xs text-warning">
                  Status: in active development. Planned capabilities are identified as design goals and are not represented as completed production features.
                </p>
              </section>
            )}

            {project.slug === "medintel" && <MedIntelWalkthrough />}

            {/* Tools & Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-surface/90 backdrop-blur border border-border rounded-lg p-6 mb-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Wrench className="w-5 h-5 text-neon-secondary" />
                <h2 className="text-xl font-bold font-mono">TOOLS & TECH STACK</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-neon-primary/10 text-neon-primary rounded border border-neon-primary/30 font-mono text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Outcome / Impact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-surface/90 backdrop-blur border border-border rounded-lg p-6 mb-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-success" />
                <h2 className="text-xl font-bold font-mono">OUTCOME / IMPACT</h2>
              </div>
              <ul className="space-y-2">
                {project.highlights.slice(3).map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-success mt-1">✓</span>
                    <span className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("click")}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-neon-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
                >
                  <ExternalLink size={18} />
                  View Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSound("click")}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-border bg-surface text-foreground font-semibold rounded-lg hover:border-neon-primary/50 transition-colors"
                >
                  <Github size={18} />
                  View Code
                </a>
              )}
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}


const medIntelExamples = [
  {
    question: "What is the record ID?",
    answer: "The record ID is MI-DEMO-104.",
    citation: "Expected citation: page 1",
    page: 1,
  },
  {
    question: "When is the administrative review due?",
    answer: "Within 15 days of document receipt.",
    citation: "Expected citation: page 2",
    page: 2,
  },
  {
    question: "What is the patient's phone number?",
    answer: "I couldn't find a patient phone number in the uploaded document.",
    citation: "No supporting source found",
    page: null,
  },
]

function MedIntelWalkthrough() {
  const [selected, setSelected] = useState(0)
  const example = medIntelExamples[selected]
  return (
    <section className="bg-surface/90 border border-neon-primary/40 rounded-lg p-4 sm:p-6 mb-6" aria-labelledby="medintel-architecture-title">
      <div className="flex items-center gap-2 mb-4">
        <Target className="w-5 h-5 text-neon-primary shrink-0" aria-hidden="true" />
        <h2 id="medintel-architecture-title" className="text-xl font-bold font-mono break-words">MEDINTEL_ARCHITECTURE</h2>
      </div>
      {[
        {
          title: "Ingestion pipeline",
          steps: [
            ["Upload", "React sends a PDF to FastAPI and starts a processing job."],
            ["Extract", "A background worker uses PyMuPDF and Tesseract OCR for scanned pages."],
            ["Prepare", "Split text into chunks, preserve original page metadata, and create embeddings."],
            ["Store", "PostgreSQL tracks data and jobs; ChromaDB indexes passages."],
          ],
        },
        {
          title: "Retrieval and answer pipeline",
          steps: [
            ["Query", "Embed the user’s question for semantic search."],
            ["Retrieve", "Find relevant text passages and their source pages in ChromaDB."],
            ["Generate", "Send the question and retrieved passage text to Qwen through Ollama."],
            ["Present", "Return a grounded answer with page citations or a not-found response."],
          ],
        },
      ].map((pipeline) => (
        <div key={pipeline.title} className="mb-5">
          <h3 className="font-semibold mb-3">{pipeline.title}</h3>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pipeline.steps.map(([title, description], index) => (
              <li key={title} className="min-w-0 rounded-lg border border-border bg-background/70 p-4">
                <span className="font-mono text-xs text-neon-primary">0{index + 1}</span>
                <h4 className="font-semibold mt-1 mb-1">{title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}
      <p className="rounded-lg border border-neon-primary/30 bg-neon-primary/10 p-3 text-sm leading-relaxed mb-6">
        <strong>Engineering decision:</strong> Embeddings locate evidence. The model receives the retrieved passage text, not the numerical vectors.
      </p>
      <div className="border-t border-border pt-6">
        <h3 className="font-semibold text-lg mb-2">Questions with evidence, not guesses</h3>
        <p className="text-sm text-muted-foreground mb-4">Interactive illustration using a fictional record. Answers are predefined expected outputs, not a live MedIntel run or benchmark result.</p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="min-w-0 space-y-3">
            <h4 className="text-sm font-mono text-muted-foreground">SOURCE DOCUMENT</h4>
            {[
              { page: 1, heading: "PAGE 1 / RECORD", body: "Record ID: MI-DEMO-104. Document status: Ready for review." },
              { page: 2, heading: "PAGE 2 / WORKFLOW", body: "Administrative review is due within 15 days of document receipt." },
            ].map((source) => (
              <article key={source.page} className={`rounded-lg border p-4 ${example.page === source.page ? "border-neon-primary bg-neon-primary/10" : "border-border bg-background/60"}`}>
                <h5 className="text-xs font-mono text-neon-primary mb-2">{source.heading}</h5>
                <p className="text-sm leading-relaxed">{source.body}</p>
              </article>
            ))}
          </div>
          <div className="min-w-0 space-y-3">
            <h4 className="text-sm font-mono text-muted-foreground">ASK A QUESTION</h4>
            <div className="space-y-2">
              {medIntelExamples.map((item, index) => (
                <button key={item.question} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}
                  className={`w-full rounded-lg border p-3 text-left text-sm leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected === index ? "border-neon-primary bg-neon-primary/10 text-foreground" : "border-border bg-background/60 text-muted-foreground hover:border-neon-primary/50"}`}>
                  {item.question}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="rounded-lg border border-border bg-background/70 p-4">
              <p className="font-mono text-xs text-neon-primary mb-2">EXPECTED ANSWER</p>
              <p className="text-sm leading-relaxed mb-2">{example.answer}</p>
              <p className="text-xs text-muted-foreground">{example.citation}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 mt-6">
        <article className="rounded-lg border border-border p-4">
          <h3 className="font-semibold mb-2">Structured extraction</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">Pydantic validates JSON shape and types. Users can review and edit extracted fields before export. Valid structure does not prove factual accuracy against a PDF.</p>
        </article>
        <article className="rounded-lg border border-border p-4">
          <h3 className="font-semibold mb-2">Privacy and scope</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">Local inference reduces external document transfers; redaction review precedes optional cloud processing. This is a personal prototype evaluated with synthetic records, not a clinical decision system.</p>
        </article>
      </div>
      <div className="mt-5 rounded-lg border border-border p-4">
        <h3 className="font-semibold mb-2">Evaluation plan</h3>
        <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
          <li>Verify the two supported answers cite the correct original page.</li>
          <li>Verify the absent phone number receives a not-found response, not an invented value or citation.</li>
          <li>Repeat with a scanned page to evaluate OCR and page mapping.</li>
          <li>Measure retrieval relevance and citation correctness on an annotated test set.</li>
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">These are proposed reproducible checks, not reported performance metrics.</p>
      </div>
    </section>
  )
}

