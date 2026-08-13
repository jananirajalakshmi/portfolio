import { Download } from 'lucide-react'
import { profile } from '../data/resumeData'

export default function Resume() {
  return (
    <section id="resume" className="bg-ink">
      <div className="max-w-content mx-auto px-6 py-20 md:py-24 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-paper">
          Interested in my background?
        </h2>
        <p className="mt-3 text-subtle max-w-md mx-auto">
          Get the full picture — education, projects, and internship experience in one document.
        </p>
        <a
          href={profile.resumeUrl}
          className="mt-8 inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-medium text-paper hover:bg-accent/90 transition-colors focus-ring"
        >
          <Download size={16} />
          Download Resume
        </a>
      </div>
    </section>
  )
}
