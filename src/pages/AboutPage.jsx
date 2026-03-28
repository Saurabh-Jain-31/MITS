import { useState } from 'react';
import { Mail, Phone, MapPin, Award, Users, BookOpen, Building2, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import PageHero from '../components/PageHero';
import { stats, leadership, faculty, facilities, alumni, departments } from '../data/mitsData';

function Section({ id, title, icon, children }) {
  return (
    <section id={id} className="about-block">
      <h2 className="about-block-title">{icon} {title}</h2>
      {children}
    </section>
  );
}

export default function AboutPage() {
  const [activeDept, setActiveDept] = useState('All');
  const [openFaq, setOpenFaq] = useState(null);
  const depts = ['All', 'CSE', 'IT', 'ME', 'EE', 'CE', 'EC'];
  const filteredFaculty = activeDept === 'All' ? faculty : faculty.filter(f => f.dept === activeDept);

  return (
    <div className="about-page">
      <PageHero
        title="About MITS Gwalior"
        subtitle="Madhav Institute of Technology & Science — 68 years of academic excellence, innovation, and nation building."
        breadcrumbs={[{ label: 'About' }]}
        bg="blue"
      />

      <div className="container about-page-container">

        {/* Quick Info Bar */}
        <div className="info-bar">
          <div className="info-bar-item"><MapPin size={15} /><span>Gola Ka Mandir, Gwalior (M.P.) - 474005</span></div>
          <div className="info-bar-item"><Phone size={15} /><span>+91-751-2409300</span></div>
          <div className="info-bar-item"><Mail size={15} /><a href="mailto:vicechancellor@mitsgwalior.in">vicechancellor@mitsgwalior.in</a></div>
          <div className="info-bar-item"><ExternalLink size={15} /><a href="https://web.mitsgwalior.in" target="_blank" rel="noreferrer">web.mitsgwalior.in</a></div>
        </div>

        {/* Stats */}
        <div className="about-stats-row">
          {stats.map(s => (
            <div key={s.label} className="about-stat-card">
              <span className="about-stat-icon">{s.icon}</span>
              <strong>{s.display}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* About the Institute */}
        <Section id="institute" title="About the Institute" icon="🏛️">
          <div className="about-two-col">
            <div className="about-text-col">
              <p>Madhav Institute of Technology & Science (MITS), Gwalior is a premier government-aided technical institution established in <strong>1957</strong> by Maharaja Jivajirao Scindia. The foundation stone was laid by Dr. Rajendra Prasad, the first President of India, on <strong>20 October 1956</strong>, and the building was inaugurated by Dr. S. Radhakrishnan on <strong>11 December 1964</strong>.</p>
              <p>In 2024, the institute was declared a <strong>Deemed University under Distinct Category</strong> by the Ministry of Education, Government of India — a landmark achievement recognizing its decades of academic excellence. The institute is operated by the <strong>Scindia Engineering College Society</strong> under the chairmanship of Jyotiraditya Scindia, Member of Parliament.</p>
              <p>MITS is accredited by <strong>NAAC with A++ Grade</strong> — the highest possible accreditation — and is ranked in the <strong>NIRF 251–300 Engineering band (2025)</strong>. The institute holds NBA accreditation for Civil, Mechanical, and Electrical Engineering programs.</p>
              <p>Spread across a <strong>47-acre campus</strong> on Race Course Road, Gwalior, MITS is home to over 8,500 students, 450+ faculty members, and 15+ departments offering B.E., M.Tech., M.B.A., M.C.A., B.Arch., and Ph.D. programs.</p>
              <div className="about-badges">
                {['NAAC A++', 'Deemed University', 'NBA Accredited', 'NIRF Ranked', 'AICTE Approved', 'UGC Recognized'].map(b => (
                  <span key={b} className="about-badge">{b}</span>
                ))}
              </div>
            </div>
            <div className="about-info-col">
              <div className="about-info-card">
                <div className="about-campus-visual">
                  <span style={{ fontSize: 80 }}>🏛️</span>
                  <p>MITS Campus</p>
                  <span>Race Course Road, Gwalior</span>
                </div>
                <div className="campus-facts-grid">
                  {[
                    { label: 'Established', value: '1957' },
                    { label: 'Campus Area', value: '47 Acres' },
                    { label: 'Type', value: 'Deemed University' },
                    { label: 'NAAC Grade', value: 'A++' },
                    { label: 'Location', value: 'Gwalior, M.P.' },
                    { label: 'Motto', value: 'Work Is Worship' },
                  ].map(f => (
                    <div key={f.label} className="campus-fact">
                      <span className="fact-label">{f.label}</span>
                      <span className="fact-value">{f.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* History */}
        <Section id="history" title="Historical Milestones" icon="📜">
          <div className="history-timeline">
            {[
              { year: '1956', event: 'Foundation stone laid by Dr. Rajendra Prasad, President of India on 20 October' },
              { year: '1957', event: 'Madhav Engineering College established by Maharaja Jivajirao Scindia with Civil, Mechanical & Electrical Engineering' },
              { year: '1964', event: 'Main building inaugurated by Dr. S. Radhakrishnan, President of India on 11 December' },
              { year: '1967', event: 'Postgraduate and Ph.D. courses in Applied Sciences introduced' },
              { year: '1981', event: 'Electronics & Communication Engineering undergraduate program started' },
              { year: '1984', event: 'Bachelor of Architecture (B.Arch.) program launched' },
              { year: '1986', event: 'Postgraduate course in Computer Applications (MCA) introduced' },
              { year: '1994', event: 'B.E. in Computer Science & Engineering started' },
              { year: '2000', event: 'Information Technology program launched' },
              { year: '2002', event: 'Biotechnology program introduced' },
              { year: '2008', event: 'Golden Jubilee celebration attended by President Pratibha Patil' },
              { year: '2019', event: 'NAAC A++ accreditation achieved — highest grade in India' },
              { year: '2024', event: 'Declared Deemed University (Distinct Category) by Ministry of Education, Govt. of India' },
            ].map((m, i) => (
              <div key={i} className="history-item">
                <div className="history-year">{m.year}</div>
                <div className="history-connector"><div className="history-dot" /></div>
                <div className="history-event">{m.event}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Leadership */}
        <Section id="leadership" title="Leadership & Administration" icon="👥">
          <div className="leaders-grid">
            {leadership.map(l => (
              <div key={l.id} className="leader-card" style={{ '--lc': l.color }}>
                <div className="leader-avatar">{l.avatar}</div>
                <div className="leader-info">
                  <h3>{l.name}</h3>
                  <p className="leader-title">{l.title}</p>
                  <p className="leader-qual">{l.qualification}</p>
                  <p className="leader-desc">{l.desc}</p>
                  <div className="leader-contacts">
                    {l.email && <a href={`mailto:${l.email}`}><Mail size={13} /> {l.email}</a>}
                    {l.phone && <span><Phone size={13} /> {l.phone}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Faculty */}
        <Section id="faculty" title="Faculty Directory" icon="👨‍🏫">
          <p className="section-intro">MITS has 450+ faculty members, many with Ph.D. degrees from IITs, NITs, and premier institutions.</p>
          <div className="dept-filter-row">
            {depts.map(d => (
              <button key={d} className={`dept-filter-btn${activeDept === d ? ' active' : ''}`}
                onClick={() => setActiveDept(d)}>{d}</button>
            ))}
          </div>
          <div className="faculty-table-wrap">
            <table className="faculty-table">
              <thead>
                <tr><th>#</th><th>Name</th><th>Designation</th><th>Qualification</th><th>Specialization</th><th>Experience</th><th>Email</th></tr>
              </thead>
              <tbody>
                {filteredFaculty.map((f, i) => (
                  <tr key={f.id}>
                    <td>{i + 1}</td>
                    <td><strong>{f.name}</strong></td>
                    <td><span className="desig-badge">{f.designation}</span></td>
                    <td>{f.qualification}</td>
                    <td>{f.specialization}</td>
                    <td>{f.experience}</td>
                    <td><a href={`mailto:${f.email}`} className="email-link">{f.email}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Facilities */}
        <Section id="facilities" title="Campus Facilities" icon="🏫">
          <div className="facilities-grid">
            {facilities.map(f => (
              <div key={f.name} className="facility-card">
                <span className="facility-icon">{f.icon}</span>
                <h3>{f.name}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Alumni */}
        <Section id="alumni" title="Notable Alumni" icon="🌟">
          <div className="alumni-grid">
            {alumni.map(a => (
              <div key={a.name} className="alumni-card">
                <span className="alumni-icon">{a.icon}</span>
                <h3>{a.name}</h3>
                <p className="alumni-role">{a.role}</p>
                <p className="alumni-org">{a.org}</p>
                <span className="alumni-batch">Batch: {a.batch}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Accreditations */}
        <Section id="accreditations" title="Accreditations & Rankings" icon="🏆">
          <div className="accred-grid">
            {[
              { title: 'NAAC A++', desc: 'Highest grade awarded by National Assessment and Accreditation Council', icon: '🥇', year: '2019' },
              { title: 'Deemed University', desc: 'Declared Deemed University (Distinct Category) by Ministry of Education, 2024', icon: '🎓', year: '2024' },
              { title: 'NBA Accredited', desc: 'National Board of Accreditation for Civil, Mechanical & Electrical Engineering programs', icon: '✅', year: '2023' },
              { title: 'NIRF 251–300', desc: 'Ranked in NIRF Engineering band 251–300 (2025)', icon: '📊', year: '2025' },
              { title: 'AICTE Approved', desc: 'All programs approved by All India Council for Technical Education', icon: '📋', year: 'Active' },
              { title: 'UGC Recognized', desc: 'Recognized by University Grants Commission of India', icon: '🏛️', year: 'Active' },
            ].map(a => (
              <div key={a.title} className="accred-card">
                <span className="accred-icon">{a.icon}</span>
                <div className="accred-year">{a.year}</div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </Section>

      </div>
    </div>
  );
}
