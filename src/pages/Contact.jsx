import { useState } from 'react'
import { Linkedin, ExternalLink } from 'lucide-react'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  function handleSubmit(e) {
    e.preventDefault()
    // No backend wired up yet. Easiest options:
    // 1) Formspree (https://formspree.io) — point the form's action at your
    //    Formspree endpoint and remove onSubmit.
    // 2) Your own API endpoint via fetch().
    setStatus('sent')
  }

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-8 max-w-content mx-auto">
      <div className="grid md:grid-cols-2 gap-14">
        <div>
          <span className="eyebrow">Contact</span>
          <h1>Get in touch.</h1>
          <p className="max-w-[48ch]">
            Open to research collaborations, teaching opportunities, and
            conversations about applied AI in healthcare. Email is the most
            reliable way to reach me.
          </p>
          <p><strong className="text-ink">Email</strong><br /><a href="mailto:you@example.com" className="text-brass hover:underline">you@example.com</a></p>
          <p>
            <strong className="text-ink">Elsewhere</strong>
          </p>
          <div className="flex gap-5">
            <a href="https://www.researchgate.net/profile/Md-Islam-Tashin" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate hover:text-brass transition-colors">
              <ExternalLink size={18} strokeWidth={1.75} /> ResearchGate
            </a>
            <a href="https://www.linkedin.com/in/msi-tashin/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate hover:text-brass transition-colors">
              <Linkedin size={18} strokeWidth={1.75} /> LinkedIn
            </a>
          </div>
        </div>

        <div>
          {status === 'sent' ? (
            <p className="font-mono text-sm text-brass">
              Thanks — this demo form doesn't send yet. Connect it to
              Formspree or your own API to make it live (see the comment in
              Contact.jsx).
            </p>
          ) : (
            <form className="grid gap-5 max-w-[560px]" onSubmit={handleSubmit}>
              <div className="form-control">
                <label className="label pb-1.5" htmlFor="name">
                  <span className="label-text font-mono text-xs uppercase tracking-wide text-slate">Name</span>
                </label>
                <input id="name" name="name" type="text" required className="input rounded-none border-line bg-white focus:outline-brass" />
              </div>
              <div className="form-control">
                <label className="label pb-1.5" htmlFor="email">
                  <span className="label-text font-mono text-xs uppercase tracking-wide text-slate">Email</span>
                </label>
                <input id="email" name="email" type="email" required className="input rounded-none border-line bg-white focus:outline-brass" />
              </div>
              <div className="form-control">
                <label className="label pb-1.5" htmlFor="message">
                  <span className="label-text font-mono text-xs uppercase tracking-wide text-slate">Message</span>
                </label>
                <textarea id="message" name="message" required rows={5} className="textarea rounded-none border-line bg-white focus:outline-brass" />
              </div>
              <button type="submit" className="btn bg-ink text-paper hover:bg-brass border-none">
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
