import { profile } from '../data/resumeData'

export default function About() {
  return (
    <section id="about" className="bg-mist border-y border-border">
      <div className="max-w-content mx-auto px-6 py-20 md:py-28">
        <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
          About
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink max-w-2xl">
          A CS graduate who builds things end to end
        </h2>
        <p className="mt-6 max-w-2xl text-base md:text-lg text-subtle leading-relaxed">
          {profile.about}
        </p>
      </div>
    </section>
  )
}
