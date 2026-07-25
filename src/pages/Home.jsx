import { Link } from 'react-router-dom'
import { Linkedin, ExternalLink, Mail } from 'lucide-react'
import { research } from '../data/research.js'

const socialLinks = [
  { href: 'https://www.researchgate.net/profile/Md-Islam-Tashin', label: 'ResearchGate', Icon: ExternalLink },
  { href: 'https://www.linkedin.com/in/msi-tashin/', label: 'LinkedIn', Icon: Linkedin },
  { href: 'mailto:you@example.com', label: 'Email', Icon: Mail },
]

export default function Home() {
  return (
    <>
      <section className="px-4 py-16 mx-auto border-b border-line sm:py-24 sm:px-8 max-w-content">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-10 items-end">
          <div>
            {/* Avatar: replace the placeholder below with your real photo.
                1) Drop your photo into /public/images/ (e.g. profile.jpg)
                2) Replace the <div className="avatar-placeholder">...</div>
                   block with:
                   <div className="avatar">
                     <div className="w-20 rounded-full">
                       <img src="/images/profile.jpg" alt="Md. Shahidul Islam Tashin" />
                     </div>
                   </div> */}
            <div className="mb-6 avatar avatar-placeholder">
              <div className="flex items-center justify-center rounded-full w-44 bg-ink text-paper">
                <span className="text-2xl font-display">
                  <img src="/images/IMG_0862.png" alt="" />
                </span>
               
              </div>
            </div>

            <span className="eyebrow">Genetic Engineering → Applied AI</span>
            <h1>
              Bridging biology and machine learning for medical diagnosis.
            </h1>
            <p className="text-lg max-w-[46ch] mt-4">
              Md. Shahidul Islam Tashin — genetic engineer turned AI researcher,
              currently completing a Professional Master's in Computer Science
              while building an explainable AI framework for gallbladder cancer
              diagnosis.
            </p>

            <div className="flex items-center gap-5 mt-5">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noreferrer"}
                  aria-label={label}
                  title={label}
                  className="transition-colors text-slate hover:text-brass"
                >
                  <Icon size={19} strokeWidth={1.75} />
                </a>
              ))}
            </div>

            <Link
              to="/research"
              className="mt-6 border-none btn bg-ink text-paper hover:bg-brass"
            >
              See the research
            </Link>
          </div>
          <div className="grid gap-3 pt-4 font-mono text-sm border-t text-slate md:border-t-0 md:border-l-2 border-brass-soft md:pt-0 md:pl-5">
            <div>
              <strong className="font-medium text-ink">Currently</strong>
              <br />
              PMSCS, Jahangirnagar University (3rd semester)
            </div>
            <div>
              <strong className="font-medium text-ink">Background</strong>
              <br />
              M.Sc. &amp; B.S. (Hons), Genetic Engineering &amp; Biotechnology,
              University of Dhaka
            </div>
            <div>
              <strong className="font-medium text-ink">Experience</strong>
              <br />7 years of college-level teaching
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 mx-auto sm:py-20 sm:px-8 max-w-content">
        <div className="flex flex-wrap items-baseline justify-between gap-6 mb-10">
          <h2>Research &amp; publications</h2>
          <Link
            to="/research"
            className="btn btn-outline border-line hover:border-brass hover:text-brass btn-sm"
          >
            All research
          </Link>
        </div>

        <div className="border-t border-line">
          {research.map((r, i) => (
            <Link
              to={`/research/${r.slug}`}
              className="case-row group"
              key={r.slug}
            >
              <span className="case-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="case-title">{r.title}</span>
              <span className="case-role">{r.role}</span>
              <span className="case-year">{r.year}</span>
              <span className="case-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
