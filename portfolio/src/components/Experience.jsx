import { Briefcase } from 'lucide-react'
import { experience } from '../data/resumeData'

export default function Experience() {
  return (
    <section id="experience" className="bg-mist border-y border-border">
      <div className="max-w-content mx-auto px-6 py-20 md:py-28">
        <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
          Experience
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink mb-12">
          Internships
        </h2>

        <div className="space-y-10">
          {experience.map((job) => (
            <div
              key={job.company}
              className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-10 border-l-2 border-border pl-6 md:pl-10 relative"
            >
              <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-paper border-2 border-accent" />
              <div>
                <p className="font-mono text-xs text-subtle">{job.duration}</p>
              </div>
              <div className="bg-paper border border-border rounded-sm p-6">
                <div className="flex items-start gap-3">
                  <Briefcase size={18} className="text-accent mt-1 shrink-0" />
                  <div>
                    <h3 className="font-display font-medium text-ink">{job.role}</h3>
                    <p className="text-subtle text-sm mt-0.5">{job.company}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-subtle leading-relaxed list-disc list-outside ml-5">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-accent bg-accentSoft rounded-sm px-2.5 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
