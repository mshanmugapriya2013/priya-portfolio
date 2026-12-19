const START = 1999;
const END = 2027;
const pos = (y) => `${((y - START) / (END - START)) * 100}%`;
const span = (a, b) => `${((b - a) / (END - START)) * 100}%`;

const studyMarks = [
  { y: 1999, label: "B.Sc." },
  { y: 2002, label: "MCA" },
  { y: 2013, label: "M.E." },
  { y: 2026.6, label: "Ph.D. in progress", end: true },
];
const workBars = [
  { a: 2002.4, b: 2010.95, label: "SITECH" },
  { a: 2013.6, b: 2026.95, label: "Mohamed Sathak Engineering College" },
];
const ticks = [2000, 2005, 2010, 2015, 2020, 2025];

const degrees = [
  ["Ph.D.", "Anna University, Chennai", "Cloud Security", "In progress", ""],
  ["M.E.", "Mohamed Sathak Engineering College, Kilakarai", "Computer Science and Engineering", "2013", "8.29 CGPA, first class"],
  ["MCA", "Madurai Kamaraj University, Madurai", "Computer Applications", "2002", "72%, first class"],
  ["B.Sc.", "Thassim Beevi Abdul Kader College for Women, Kilakarai", "Home Science with Computer Applications", "1999", "63%, first class"],
];

const skills = [
  ["Languages", "C, C++, Java (core and advanced)"],
  ["GUI", "Visual Basic, .NET"],
  ["Web", "HTML, DHTML, VBScript, JavaScript, ASP"],
  ["Databases", "Oracle, MS Access, SQL Server"],
  ["Packages", "MS Office, PageMaker"],
  ["Systems", "Windows XP, Windows 9x, DOS"],
];

const talks = [
  {
    title: "Measuring different dependency function from relational database data",
    venues: ["ICIESMS 2013, Vickram College of Engineering and Technology, Enathi (international)"],
  },
  {
    title: "Extract the repeated data using partition method and pruning",
    venues: [
      "RTCT 2013, Ganapathy Chettiar College of Engineering and Technology, Paramakudi (international)",
      "NCRCCT 2013, St. Michael College of Engineering and Technology, Sivagangai (national)",
      "RTACC 2013, Mahakavi Bharathiyar College of Engineering and Technology, Tirunelveli (national)",
      "NCISPCC 2013, Mohamed Sathak Engineering College, Kilakarai (national)",
    ],
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="hero">
        <div className="wrap">
          <p className="role">Assistant Professor, Computer Science and Engineering</p>
          <h1>Shanmugapriya&nbsp;M</h1>
          <p className="lede">
            I teach programming and data structures at Mohamed Sathak Engineering College, Kilakarai, and
            I am completing a Ph.D. in cloud security at Anna University.
          </p>
          <a className="mail" href="mailto:m.shanmugapriya2013@gmail.com">m.shanmugapriya2013@gmail.com</a>
        </div>
      </header>

      <main id="main">
        <section className="wrap ruler-section" aria-labelledby="path">
          <h2 id="path">Twenty-seven years, drawn to scale</h2>
          <div className="scroll" tabIndex={0} role="group" aria-label="Timeline of study and teaching, 1999 to today">
            <div className="ruler">
              <div className="row row-study">
                <span className="row-name">Study</span>
                {studyMarks.map((m) => (
                  <span key={m.label} className={`mark${m.end ? " end" : ""}`} style={{ left: pos(m.y) }}>
                    <i />
                    <b>{m.label}</b>
                  </span>
                ))}
              </div>
              <div className="row row-work">
                <span className="row-name">Teaching</span>
                {workBars.map((w, i) => (
                  <span
                    key={w.label}
                    className="bar"
                    style={{ left: pos(w.a), width: span(w.a, w.b), "--d": `${i * 220}ms` }}
                  >
                    <b>{w.label}</b>
                  </span>
                ))}
              </div>
              <div className="axis">
                {ticks.map((t) => (
                  <span key={t} style={{ left: pos(t) }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
          <p className="note">
            The gap between the two teaching bars is 2011 to mid 2013, when I completed my M.E.
          </p>
        </section>

        <section className="wrap two" aria-labelledby="obj">
          <h2 id="obj">Where I am headed</h2>
          <p className="prose">
            I want to work somewhere that keeps asking more of what I know, so my skills are used fully and
            what I do adds to the organisation&rsquo;s success.
          </p>
        </section>

        <section className="wrap" aria-labelledby="edu">
          <h2 id="edu">Education</h2>
          <div className="tablewrap">
            <table>
              <thead>
                <tr><th>Degree</th><th>Institution</th><th>Specialisation</th><th>Year</th><th>Result</th></tr>
              </thead>
              <tbody>
                {degrees.map(([d, i, s, y, r]) => (
                  <tr key={d}>
                    <th scope="row">{d}</th><td>{i}</td><td>{s}</td><td>{y}</td><td>{r || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="wrap two" aria-labelledby="teach">
          <h2 id="teach">Teaching</h2>
          <div>
            <ul className="jobs">
              <li>
                <h3>Assistant Professor</h3>
                <p>Mohamed Sathak Engineering College, Kilakarai. August 2013 to today.</p>
              </li>
              <li>
                <h3>Software Faculty</h3>
                <p>SITECH. June 2002 to December 2010.</p>
              </li>
            </ul>
            <h3 className="sub">Subjects I have handled</h3>
            <p className="prose">C, C++, Java, Visual Basic and .NET, plus data structures and algorithms.</p>
            <h3 className="sub">Interests</h3>
            <p className="prose">Image processing, web technology, object-oriented programming and data structures.</p>
          </div>
        </section>

        <section className="wrap two" aria-labelledby="res">
          <h2 id="res">Research</h2>
          <div>
            <h3>Postgraduate projects</h3>
            <article className="proj">
              <h4>Extracting repeated data with partitioning and pruning</h4>
              <p>
                Data mining. Finding dependencies in data matters for database design, data quality
                management and knowledge representation.
              </p>
            </article>
            <article className="proj">
              <h4>Employee Grievance System</h4>
              <p>Written in ASP. Collects an employee&rsquo;s complaints and forwards them to a senior official to resolve.</p>
            </article>
            <h3 className="sub">Papers presented in 2013</h3>
            {talks.map((t) => (
              <article className="proj" key={t.title}>
                <h4>{t.title}</h4>
                <ul className="venues">
                  {t.venues.map((v) => <li key={v}>{v}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap" aria-labelledby="tech">
          <h2 id="tech">Technical exposure</h2>
          <dl className="skills">
            {skills.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>

        <section className="wrap two" aria-labelledby="hi">
          <h2 id="hi">Working with me</h2>
          <div>
            <ul className="plain">
              <li>An honest work ethic that holds up in demanding settings.</li>
              <li>Keen to learn new things and put them into practice.</li>
              <li>Works well in a team, and enjoys public speaking.</li>
            </ul>
            <p className="prose">Languages: Tamil and English.</p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>Based in Ramanathapuram, Tamil Nadu.</p>
          <a href="mailto:m.shanmugapriya2013@gmail.com">m.shanmugapriya2013@gmail.com</a>
        </div>
      </footer>
    </>
  );
}
