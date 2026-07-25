import { useState } from 'react'
import { Linkedin, ExternalLink, MessageCircle } from 'lucide-react'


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
    <section className="px-4 py-16 mx-auto sm:py-20 sm:px-8 max-w-content">
      <div className="grid md:grid-cols-2 gap-14">
        <div>
          <span className="eyebrow">Contact</span>
          <h1>Get in touch.</h1>
          <p className="max-w-[48ch]">
            Open to research collaborations, teaching opportunities, and
            conversations about applied AI in healthcare. Email is the most
            reliable way to reach me.
          </p>
          <p>
            <strong className="text-ink">Email</strong>
            <br />
            <a
              href="mailto:you@example.com"
              className="text-brass hover:underline"
            >
              shahidul.du.geb@gmail.com
            </a>
          </p>
          <p>
            <strong className="text-ink">Elsewhere</strong>
          </p>
          <div className="flex gap-5">
            <a
              href="https://www.researchgate.net/profile/Md-Islam-Tashin"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors text-slate hover:text-brass"
            >
              <ExternalLink size={18} strokeWidth={1.75} /> ResearchGate
            </a>

            <a
              href="https://www.linkedin.com/in/msi-tashin/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors text-slate hover:text-brass"
            >
              <Linkedin size={18} strokeWidth={1.75} /> LinkedIn
            </a>
            <a
              href="https://www.facebook.com/msit.virus"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors text-slate hover:text-brass"
            >
              <ExternalLink size={18} strokeWidth={1.75} /> Facebook
            </a>
            <a
              href="https://wa.me/8801572104998"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors text-slate hover:text-brass"
            >
              <MessageCircle size={18} strokeWidth={1.75} /> WhatsApp
            </a>
          </div>
        </div>

        <div>
          {status === "sent" ? (
            <p className="font-mono text-sm text-brass">
              Thanks — this demo form doesn't send yet. Connect it to Formspree
              or your own API to make it live (see the comment in Contact.jsx).
            </p>
          ) : (
            <form className="grid gap-5 max-w-[560px]" onSubmit={handleSubmit}>
              <div className="form-control">
                <label className="label pb-1.5" htmlFor="name">
                  <span className="font-mono text-xs tracking-wide uppercase label-text text-slate">
                    Name
                  </span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="bg-white rounded-none input border-line focus:outline-brass"
                />
              </div>
              <div className="form-control">
                <label className="label pb-1.5" htmlFor="email">
                  <span className="font-mono text-xs tracking-wide uppercase label-text text-slate">
                    Email
                  </span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="bg-white rounded-none input border-line focus:outline-brass"
                />
              </div>
              <div className="form-control">
                <label className="label pb-1.5" htmlFor="message">
                  <span className="font-mono text-xs tracking-wide uppercase label-text text-slate">
                    Message
                  </span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="bg-white rounded-none textarea border-line focus:outline-brass"
                />
              </div>
              <button
                type="submit"
                className="border-none btn bg-ink text-paper hover:bg-brass"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
