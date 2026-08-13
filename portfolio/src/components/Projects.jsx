import { Github, ExternalLink } from 'lucide-react'
import BracketFrame from './BracketFrame'
import { projects } from '../data/resumeData'

export default function Projects() {
  return (
    <section id="projects" className="max-w-content mx-auto px-6 py-20 md:py-28">
      <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">Projects</p>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink mb-12">
        Selected work
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <BracketFrame
            key={project.name}
            className={`border border-border rounded-sm p-7 flex flex-col ${
              project.featured ? 'md:col-span-1' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-1">
              <p className="font-mono text-xs text-subtle">{project.type} · {project.date}</p>
            </div>
            <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
            <p className="text-sm text-accent mt-1">{project.subtitle}</p>

            <p className="mt-4 text-sm text-subtle leading-relaxed flex-1">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs text-subtle border border-border rounded-sm px-2.5 py-1"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-5 text-sm">
              <a
                href={project.github}
                className="inline-flex items-center gap-1.5 text-ink font-medium hover:text-accent transition-colors focus-ring"
              >
                <Github size={16} />
                View GitHub
              </a>
              <a
                href={project.demo}
                className="inline-flex items-center gap-1.5 text-subtle hover:text-accent transition-colors focus-ring"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            </div>
          </BracketFrame>
        ))}
      </div>
    </section>
  )
}
