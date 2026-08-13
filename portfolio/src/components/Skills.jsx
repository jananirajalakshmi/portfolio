import { skills } from '../data/resumeData'

export default function Skills() {
  return (
    <section id="skills" className="max-w-content mx-auto px-6 py-20 md:py-28">
      <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">Skills</p>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink mb-12">
        Technical toolkit
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((group) => (
          <div
            key={group.category}
            className="border border-border rounded-sm p-6 hover:border-accent/50 transition-colors"
          >
            <h3 className="font-display font-medium text-ink mb-4">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs text-subtle border border-border bg-mist rounded-sm px-2.5 py-1"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
