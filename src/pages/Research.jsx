import { Link } from 'react-router-dom'
import { research } from '../data/research.js'

export default function Research() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-8 max-w-content mx-auto">
      <span className="eyebrow">Research</span>
      <h1>Research &amp; publications</h1>
      <p className="max-w-[55ch] mb-12">
        Published work and an ongoing project applying machine learning and
        explainable AI to medical diagnosis — the throughline from my
        original training in genetics to my current work in computer
        science.
      </p>

      <div className="border-t border-line">
        {research.map((r, i) => (
          <Link to={`/research/${r.slug}`} className="case-row group" key={r.slug}>
            <span className="case-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="case-title">{r.title}</span>
            <span className="case-role">{r.role}</span>
            <span className="case-year">{r.year}</span>
            <span className="case-arrow">→</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
