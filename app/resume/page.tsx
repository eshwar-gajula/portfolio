"use client"

import { motion } from "framer-motion"
import { Download, Printer, Mail, MapPin, Linkedin, Github, Phone, Globe, ExternalLink } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CommandBar } from "@/components/command-bar"
import { MultiLanguageMatrix } from "@/components/backgrounds"
import { useAudio } from "@/components/audio-provider"
import { resumeData } from "@/src/data"

function formatResumeDate(value: string) {
  if (!/^\d{4}-\d{2}$/.test(value)) return value

  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value + "-01T00:00:00.000Z"))
}

const resumeFile = "/assets/Eshwar_Gajula_Resume_Professional.docx"

export default function ResumePage() {
  const { playSound } = useAudio()

  const handlePrint = () => {
    playSound("click")
    window.print()
  }

  return (
    <>
      <div className="print:hidden">
        <Header />
      </div>

      <main
        id="main-content"
        className="relative min-h-screen overflow-hidden bg-background pb-16 pt-20 sm:pt-24 print:min-h-0 print:overflow-visible print:bg-white print:p-0"
      >
        <div className="print:hidden">
          <MultiLanguageMatrix opacity={0.5} />
        </div>

        <div className="container relative z-10 mx-auto px-4 print:max-w-none print:px-0">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center print:hidden">
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">
                <span className="text-neon-primary">&gt;</span> Resume
              </h1>
              <p className="text-xs text-muted-foreground sm:text-sm">
                Current profile and selected work
              </p>
            </div>
            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={handlePrint}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm transition-colors hover:border-neon-primary/50 sm:flex-none sm:px-4"
              >
                <Printer size={16} aria-hidden="true" />
                <span>Print</span>
              </button>
              <a
                href={resumeFile}
                download="Eshwar_Gajula_Resume_Professional.docx"
                onClick={() => playSound("success")}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-neon-primary px-3 py-2 text-sm text-primary-foreground transition-opacity hover:opacity-90 sm:flex-none sm:px-4"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download DOCX</span>
              </a>
            </div>
          </div>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-4xl rounded-lg border border-border bg-surface p-6 shadow-sm sm:p-8 md:p-12 print:max-w-none print:rounded-none print:border-none print:bg-white print:p-0 print:shadow-none"
          >
            <header className="mb-7 border-b border-border pb-6 print:mb-5 print:border-gray-300 print:pb-4">
              <h1 className="mb-2 text-3xl font-bold text-foreground sm:text-4xl print:text-black">
                {resumeData.name}
              </h1>
              <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground sm:text-base print:text-gray-700">
                {resumeData.title}
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <a
                  href={"mailto:" + resumeData.email}
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-neon-primary print:text-gray-700"
                >
                  <Mail size={14} aria-hidden="true" />
                  {resumeData.email}
                </a>
                {resumeData.phone && (
                  <a
                    href={"tel:" + resumeData.phone}
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-neon-primary print:text-gray-700"
                  >
                    <Phone size={14} aria-hidden="true" />
                    {resumeData.phone}
                  </a>
                )}
                <span className="inline-flex items-center gap-1.5 text-muted-foreground print:text-gray-700">
                  <MapPin size={14} aria-hidden="true" />
                  {resumeData.location}
                </span>
                <a
                  href={resumeData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-neon-primary print:text-gray-700"
                >
                  <Github size={14} aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={resumeData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-neon-primary print:text-gray-700"
                >
                  <Linkedin size={14} aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={resumeData.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-neon-primary print:text-gray-700"
                >
                  <Globe size={14} aria-hidden="true" />
                  Portfolio
                </a>
              </div>
            </header>

            <section className="mb-7 print:mb-5" aria-labelledby="resume-summary">
              <h2 id="resume-summary" className="mb-2 text-base font-bold text-neon-primary print:text-black">
                Professional Summary
              </h2>
              <p className="text-sm leading-6 text-muted-foreground print:text-gray-800">
                {resumeData.summary}
              </p>
            </section>

            <section className="mb-7 print:mb-5" aria-labelledby="resume-stack">
              <h2 id="resume-stack" className="mb-3 text-base font-bold text-neon-primary print:text-black">
                Core Technical Stack
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 print:grid-cols-2">
                {resumeData.technicalStack.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-md border border-border bg-surface-elevated/60 p-3 print:break-inside-avoid print:border-gray-200 print:bg-white"
                  >
                    <h3 className="mb-2 text-sm font-semibold text-foreground print:text-black">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded bg-surface px-2 py-1 text-xs text-muted-foreground print:bg-gray-100 print:text-gray-800"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-7 print:mb-5" aria-labelledby="resume-experience">
              <h2 id="resume-experience" className="mb-3 text-base font-bold text-neon-primary print:text-black">
                Professional Experience
              </h2>
              <div className="space-y-4">
                {resumeData.experience.map((experience) => (
                  <article key={experience.id} className="print:break-inside-avoid">
                    <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-semibold text-foreground print:text-black">{experience.role}</h3>
                      <span className="text-sm text-muted-foreground print:text-gray-600">
                        {formatResumeDate(experience.startDate)} – {formatResumeDate(experience.endDate)}
                      </span>
                    </div>
                    <p className="mb-2 text-sm text-muted-foreground print:text-gray-700">
                      {experience.company}
                    </p>
                    {experience.description && (
                      <p className="mb-2 text-sm leading-5 text-muted-foreground print:text-gray-800">
                        {experience.description}
                      </p>
                    )}
                    <ul className="list-disc space-y-1 pl-5 text-sm leading-5 text-muted-foreground print:text-gray-800">
                      {experience.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="mb-7 print:mb-5" aria-labelledby="resume-projects">
              <h2 id="resume-projects" className="mb-3 text-base font-bold text-neon-primary print:text-black">
                Selected Projects
              </h2>
              <div className="space-y-5">
                {resumeData.resumeProjects.map((project) => (
                  <article key={project.id} className="print:break-inside-avoid">
                    <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-semibold text-foreground print:text-black">{project.name}</h3>
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-neon-primary hover:underline print:text-gray-700"
                        >
                          GitHub <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-sm text-muted-foreground print:text-gray-600">
                          {project.context}
                        </span>
                      )}
                    </div>
                    {project.githubUrl && (
                      <p className="mb-2 text-sm text-muted-foreground print:text-gray-600">{project.context}</p>
                    )}
                    <p className="mb-2 text-sm leading-5 text-muted-foreground print:text-gray-700">
                      <span className="font-semibold text-foreground print:text-black">Stack: </span>
                      {project.techStack.join(", ")}
                    </p>
                    <ul className="list-disc space-y-1 pl-5 text-sm leading-5 text-muted-foreground print:text-gray-800">
                      {project.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="resume-education">
              <h2 id="resume-education" className="mb-3 text-base font-bold text-neon-primary print:text-black">
                Education
              </h2>
              <div className="space-y-3">
                {resumeData.education.map((education) => (
                  <article key={education.institution} className="print:break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-semibold text-foreground print:text-black">
                        {education.degree}, {education.field}
                      </h3>
                      <span className="text-sm text-muted-foreground print:text-gray-600">
                        {education.startDate} – {education.endDate}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground print:text-gray-700">
                      {education.institution}
                      {education.location ? ", " + education.location : ""}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </motion.article>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
        <CommandBar />
      </div>
    </>
  )
}
