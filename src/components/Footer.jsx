export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer border-t border-line mt-24 px-4 sm:px-8 py-10 max-w-content mx-auto flex flex-col sm:flex-row justify-between gap-3 font-mono text-xs text-slate">
      <span>© {year} Md. Shahidul Islam Tashin</span>
      <span className="flex gap-1 flex-wrap">
        <a
          href="https://www.researchgate.net/profile/Md-Islam-Tashin"
          target="_blank"
          rel="noreferrer"
          className="hover:text-brass transition-colors"
        >
          ResearchGate
        </a>
        <span>·</span>
        <a
          href="https://www.linkedin.com/in/msi-tashin/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-brass transition-colors"
        >
          LinkedIn
        </a>
        <span>·</span>
        <a href="mailto:you@example.com" className="hover:text-brass transition-colors">
          Email
        </a>
      </span>
    </footer>
  )
}
