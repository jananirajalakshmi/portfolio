import { Award } from 'lucide-react'
import { certifications } from '../data/resumeData'

export default function Certifications() {
  return (
    <section id="certifications" className="bg-mist border-y border-border">
      <div className="max-w-content mx-auto px-6 py-20 md:py-28">
        <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
          Certifications
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink mb-12">
          Continued learning
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="bg-paper border border-border rounded-sm p-5 flex items-start gap-3"
            >
              <Award size={18} className="text-accent mt-0.5 shrink-0" />
              <div>
                <h3 className="font-display text-sm font-medium text-ink leading-snug">
                  {cert.name}
                </h3>
                <p className="text-xs text-subtle mt-1">{cert.org}</p>
                {cert.link && (
                  <a
                    href={cert.link}
                    className="text-xs text-accent mt-2 inline-block hover:underline focus-ring"
                  >
                    View credential
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
