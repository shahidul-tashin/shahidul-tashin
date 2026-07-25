export default function About() {
  return (
    <section className="px-4 py-16 mx-auto sm:py-20 sm:px-8 max-w-content">
      <span className="eyebrow">About</span>
      <h1>From a genetics lab bench to a machine learning notebook.</h1>

      <div className="grid mt-12 md:grid-cols-2 gap-14">
        <div>
          <p>
            I'm a genetic engineer by training and an AI researcher by current
            pursuit. After completing a B.S. (Honours) and M.Sc. (Thesis) in
            Genetic Engineering and Biotechnology at the University of Dhaka, I
            spent seven years teaching at the college level before deciding to
            formally retrain in computer science.
          </p>
          <p>
            I'm now completing a Professional Master's in Computer Science
            (PMSCS) at Jahangirnagar University, where my coursework has moved
            from foundational programming and data structures into machine
            learning, deep learning, and computational intelligence. My current
            research applies that training to a problem close to my original
            field: building an explainable AI framework that helps diagnose
            gallbladder cancer from CT scans and radiology reports.
          </p>
          <p>
            I'm drawn to the boundary between the two disciplines — where a
            biological question needs a computational method, and where a
            computational model needs to be trustworthy enough for a clinical
            setting.
          </p>

          <h3 className="mt-10">Academic record</h3>
          <div className="w-full mt-4 bg-white border rounded-none stats stats-vertical sm:stats-horizontal border-line">
            <div className="stat">
              <div className="font-mono text-xs stat-title">SSC (2008)</div>
              <div className="text-2xl stat-value font-display text-ink">
                5.00
              </div>
              <div className="stat-desc">GPA</div>
            </div>
            <div className="stat">
              <div className="font-mono text-xs stat-title">HSC (2010)</div>
              <div className="text-2xl stat-value font-display text-ink">
                5.00
              </div>
              <div className="stat-desc">GPA</div>
            </div>
            <div className="stat">
              <div className="font-mono text-xs stat-title">
                B.S. Hons (2015)
              </div>
              <div className="text-2xl stat-value font-display text-ink">
                3.51
              </div>
              <div className="stat-desc">CGPA / 4.00</div>
            </div>
            <div className="stat">
              <div className="font-mono text-xs stat-title">M.Sc. (2017)</div>
              <div className="text-2xl stat-value font-display text-ink">
                3.52
              </div>
              <div className="stat-desc">CGPA / 4.00</div>
            </div>
            <div className="stat">
              <div className="font-mono text-xs stat-title">M.Sc. (2026)</div>
              <div className="text-2xl stat-value font-display text-ink">
                4.00(2 smstr)
              </div>
              <div className="stat-desc">CGPA / 4.00</div>
            </div>
          </div>
        </div>

        <div>
          <h3>Master's in Computer Science</h3>
          <p className="mb-6">Jahangirnagar University — in progress</p>

          <ul className="timeline timeline-vertical timeline-compact !p-0 before:!bg-line">
            <li>
              <div className="pr-4 font-mono text-xs timeline-start text-slate">
                Semester 1<br />
                CGPA 4.00/4.00
              </div>
              <div className="timeline-middle">
                <span className="w-2.5 h-2.5 rounded-full bg-brass block" />
              </div>
              <div className="bg-white rounded-none shadow-none timeline-end timeline-box border-line">
                Programming Languages, Data Structures &amp; Algorithms, Data
                Communication, Software Engineering, Database Management
              </div>
              <hr className="!bg-line" />
            </li>
            <li>
              <hr className="!bg-line" />
              <div className="pr-4 font-mono text-xs timeline-start text-slate">
                Semester 2<br />
                CGPA 4.00/4.00
              </div>
              <div className="timeline-middle">
                <span className="w-2.5 h-2.5 rounded-full bg-brass block" />
              </div>
              <div className="bg-white rounded-none shadow-none timeline-end timeline-box border-line">
                Machine Learning, Deep Learning, Neuroinformatics, Computational
                Intelligence
              </div>
              <hr className="!bg-line" />
            </li>
            <li>
              <hr className="!bg-line" />
              <div className="pr-4 font-mono text-xs timeline-start text-slate">
                Semester 3<br />
                In progress
              </div>
              <div className="timeline-middle">
                <span className="w-2.5 h-2.5 rounded-full bg-ink block" />
              </div>
              <div className="bg-white rounded-none shadow-none timeline-end timeline-box border-line">
                Digital Image Processing, Introduction to Data Science, Computer
                Architecture, Artificial Intelligence
              </div>
            </li>
          </ul>

          <h3 className="mt-10">Experience</h3>
          <p>
            <strong className="text-ink">College-level Lecturer</strong> — 7
            years teaching genetics and biotechnology at the undergraduate
            level.
          </p>

          <h3 className="mt-8">Skills</h3>
          <ul className="flex flex-wrap gap-2.5 mt-3 list-none p-0">
            {[
              "Python",
              "Machine Learning",
              "Deep Learning",
              "Explainable AI (SHAP/LIME)",
              "NLP",
              "Medical Imaging",
              "Data Structures & Algorithms",
              "Genetics",
            ].map((s) => (
              <li
                key={s}
                className="font-mono text-xs border border-line px-3 py-1.5 text-slate"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
