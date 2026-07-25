export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="flex flex-col justify-between gap-3 px-4 py-10 mx-auto mt-24 font-mono text-xs border-t footer border-line sm:px-8 max-w-content sm:flex-row text-slate">
      <span>© {year} Md. Shahidul Islam Tashin</span>
      <span className="flex flex-wrap gap-1">
        <a
          href="https://www.researchgate.net/profile/Md-Islam-Tashin"
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-brass"
        >
          ResearchGate
        </a>
        <span>·</span>
        <a
          href="https://www.linkedin.com/in/msi-tashin/"
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-brass"
        >
          LinkedIn
        </a>
        <span>·</span>
        <a href="shahidul.du.geb@gmail.com" className="transition-colors hover:text-brass">
          Email
        </a>
      </span>
    </footer>
  )
}
