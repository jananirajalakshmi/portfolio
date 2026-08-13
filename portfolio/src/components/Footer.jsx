import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/resumeData'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-mist">
      <div className="max-w-content mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold text-ink">{profile.name}</p>
          <p className="text-sm text-subtle">{profile.headline}</p>
        </div>

        <div className="flex items-center gap-5 text-subtle">
          <a href={profile.github} aria-label="GitHub" className="hover:text-ink transition-colors focus-ring">
            <Github size={18} />
          </a>
          <a href={profile.linkedin} aria-label="LinkedIn" className="hover:text-ink transition-colors focus-ring">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-ink transition-colors focus-ring">
            <Mail size={18} />
          </a>
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 text-sm text-subtle hover:text-ink transition-colors focus-ring"
        >
          Back to top
          <ArrowUp size={14} />
        </a>
      </div>
      <div className="text-center text-xs text-subtle pb-6">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </div>
    </footer>
  )
}
