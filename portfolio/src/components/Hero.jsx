import { Github, Linkedin, ArrowDown, Download } from 'lucide-react'
import BracketFrame from './BracketFrame'
import { profile } from '../data/resumeData'

export default function Hero() {
  return (
    <section id="home" className="max-w-content mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="grid md:grid-cols-[1fr_auto] gap-12 items-start">
        <div className="reveal">
          {profile.openToOpportunities && (
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-mist px-3 py-1 text-xs font-mono text-subtle mb-6">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Open to opportunities
            </div>
          )}

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-ink leading-[1.05]">
            {profile.name}
          </h1>

          <p className="mt-4 text-lg md:text-xl font-mono text-accent">
            {profile.headline}
          </p>

          <p className="mt-6 max-w-xl text-base md:text-lg text-subtle leading-relaxed">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-3 text-sm font-medium text-paper hover:bg-navy transition-colors focus-ring"
            >
              View Projects
            </a>
            <a
              href={profile.resumeUrl}
              className="inline-flex items-center gap-2 rounded-sm border border-ink px-5 py-3 text-sm font-medium text-ink hover:bg-mist transition-colors focus-ring"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-subtle hover:text-ink transition-colors focus-ring"
            >
              Contact Me
              <ArrowDown size={14} />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5 text-subtle">
            <a
              href={profile.github}
              className="hover:text-ink transition-colors focus-ring"
              aria-label="GitHub profile"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.linkedin}
              className="hover:text-ink transition-colors focus-ring"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <BracketFrame className="hidden md:flex w-40 h-40 items-center justify-center border border-border bg-mist p-6 shrink-0">
          <div className="text-center">
            <p className="font-mono text-xs text-subtle">CGPA</p>
            <p className="font-display text-4xl font-semibold text-ink mt-1">8.3</p>
            <p className="font-mono text-xs text-subtle mt-1">2026 · CSE</p>
          </div>
        </BracketFrame>
      </div>
    </section>
  )
}
