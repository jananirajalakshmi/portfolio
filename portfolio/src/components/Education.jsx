import { GraduationCap } from 'lucide-react'
import { education } from '../data/resumeData'

export default function Education() {
  return (
    <section id="education" className="max-w-content mx-auto px-6 py-20 md:py-28">
      <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">Education</p>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink mb-12">
        Academic background
      </h2>

      <div className="space-y-6">
        {education.map((edu) => (
          <div
            key={edu.degree + edu.duration}
            className="flex items-start gap-4 border border-border rounded-sm p-6"
          >
            <GraduationCap size={20} className="text-accent mt-1 shrink-0" />
            <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="font-display font-medium text-ink">{edu.degree}</h3>
                <p className="text-sm text-subtle mt-0.5">{edu.school}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono text-xs text-subtle">{edu.duration}</p>
                <p className="font-mono text-xs text-accent mt-0.5">{edu.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
