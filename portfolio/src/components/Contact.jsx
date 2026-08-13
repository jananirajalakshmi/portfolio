import { useState } from 'react'
import { Mail, Phone, Linkedin, Github, MapPin } from 'lucide-react'
import { profile } from '../data/resumeData'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    if (!form.email.trim()) next.email = 'Enter your email.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (!form.subject.trim()) next.subject = 'Enter a subject.'
    if (!form.message.trim()) next.message = 'Write a message.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) {
      // No backend is configured. Replace this with a real submission
      // handler (e.g. an email API or form service) before going live.
      setStatus('This form isn\u2019t connected to a backend yet \u2014 please email me directly for now.')
    }
  }

  const field = (name, label, type = 'text') => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-ink mb-1.5">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          rows={5}
          value={form[name]}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          className="w-full rounded-sm border border-border bg-paper px-4 py-2.5 text-sm text-ink focus-ring focus:border-accent"
        />
      ) : (
        <input
          id={name}
          type={type}
          value={form[name]}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          className="w-full rounded-sm border border-border bg-paper px-4 py-2.5 text-sm text-ink focus-ring focus:border-accent"
        />
      )}
      {errors[name] && <p className="text-xs text-red-600 mt-1">{errors[name]}</p>}
    </div>
  )

  return (
    <section id="contact" className="max-w-content mx-auto px-6 py-20 md:py-28">
      <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">Contact</p>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-ink mb-12">
        Let&apos;s talk
      </h2>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-5">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-subtle hover:text-ink transition-colors focus-ring">
            <Mail size={18} className="text-accent" />
            {profile.email}
          </a>
          <a href={`tel:${profile.phone}`} className="flex items-center gap-3 text-subtle hover:text-ink transition-colors focus-ring">
            <Phone size={18} className="text-accent" />
            {profile.phone}
          </a>
          <div className="flex items-center gap-3 text-subtle">
            <MapPin size={18} className="text-accent" />
            {profile.location}
          </div>
          <a href={profile.linkedin} className="flex items-center gap-3 text-subtle hover:text-ink transition-colors focus-ring">
            <Linkedin size={18} className="text-accent" />
            LinkedIn
          </a>
          <a href={profile.github} className="flex items-center gap-3 text-subtle hover:text-ink transition-colors focus-ring">
            <Github size={18} className="text-accent" />
            GitHub
          </a>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {field('name', 'Name')}
          {field('email', 'Email', 'email')}
          {field('subject', 'Subject')}
          {field('message', 'Message', 'textarea')}
          <button
            type="submit"
            className="inline-flex items-center rounded-sm bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-navy transition-colors focus-ring"
          >
            Send Message
          </button>
          {status && <p className="text-sm text-subtle mt-2">{status}</p>}
        </form>
      </div>
    </section>
  )
}
