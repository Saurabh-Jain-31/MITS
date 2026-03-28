import PageHero from '../components/PageHero';

const researchAreas = [
  { area: 'Artificial Intelligence & Machine Learning', dept: 'CSE/IT', icon: '🤖', projects: 12, publications: 45 },
  { area: 'Power Systems & Smart Grid', dept: 'EE', icon: '⚡', projects: 8, publications: 32 },
  { area: 'Structural Engineering & Composites', dept: 'CE', icon: '🏗️', projects: 6, publications: 28 },
  { area: 'Manufacturing & Industry 4.0', dept: 'ME', icon: '⚙️', projects: 10, publications: 38 },
  { area: 'VLSI & Embedded Systems', dept: 'EC', icon: '📡', projects: 7, publications: 25 },
  { area: 'Cybersecurity & Blockchain', dept: 'CSE', icon: '🔐', projects: 5, publications: 18 },
  { area: 'Renewable Energy', dept: 'EE/ME', icon: '🌱', projects: 9, publications: 30 },
  { area: 'Biomedical Engineering', dept: 'BT/EC', icon: '🧬', projects: 4, publications: 15 },
];

const publications = [
  { title: 'Deep Learning-based Fault Detection in Power Systems', authors: 'Dr. Manjaree Pandit et al.', journal: 'IEEE Transactions on Power Systems', year: 2025, impact: '8.2' },
  { title: 'Optimized CAD/CAM for Additive Manufacturing', authors: 'Dr. M. K. Sagar et al.', journal: 'Journal of Manufacturing Science', year: 2025, impact: '5.4' },
  { title: 'Federated Learning for Privacy-Preserving Healthcare', authors: 'Dr. A. K. Wadhwani et al.', journal: 'IEEE Access', year: 2024, impact: '3.9' },
  { title: 'Seismic Analysis of RC Structures with Base Isolation', authors: 'Dr. S. K. Jain et al.', journal: 'Engineering Structures', year: 2024, impact: '5.6' },
  { title: 'IoT-based Smart Agriculture Monitoring System', authors: 'Dr. Rajesh Shrivastava et al.', journal: 'Computers & Electronics in Agriculture', year: 2024, impact: '6.8' },
  { title: 'VLSI Implementation of AES Encryption Algorithm', authors: 'EC Department', journal: 'Microelectronics Journal', year: 2023, impact: '2.8' },
];

const fundedProjects = [
  { title: 'AI-based Predictive Maintenance for Industrial Equipment', agency: 'DST-SERB', amount: '₹ 45 Lakhs', pi: 'Dr. A. K. Wadhwani', duration: '2023–2026' },
  { title: 'Smart Grid Integration with Renewable Energy Sources', agency: 'MNRE', amount: '₹ 62 Lakhs', pi: 'Dr. Manjaree Pandit', duration: '2022–2025' },
  { title: 'Development of High-Strength Concrete for Seismic Zones', agency: 'CSIR', amount: '₹ 28 Lakhs', pi: 'Dr. S. K. Jain', duration: '2023–2025' },
  { title: 'Blockchain-based Academic Credential Verification', agency: 'MeitY', amount: '₹ 35 Lakhs', pi: 'Dr. Rajesh Shrivastava', duration: '2024–2026' },
  { title: 'Additive Manufacturing for Aerospace Components', agency: 'DRDO', amount: '₹ 80 Lakhs', pi: 'Dr. M. K. Sagar', duration: '2022–2025' },
];

export default function ResearchPage() {
  return (
    <div className="research-page">
      <PageHero
        title="Research & Innovation"
        subtitle="Advancing knowledge through cutting-edge research, funded projects, and industry collaborations."
        breadcrumbs={[{ label: 'Research' }]}
        bg="green"
      />
      <div className="container page-container">

        {/* Stats */}
        <div className="research-stats">
          {[
            { label: 'Research Papers', value: '2,000+', icon: '📄' },
            { label: 'Funded Projects', value: '50+', icon: '💰' },
            { label: 'Patents Filed', value: '35+', icon: '🏅' },
            { label: 'Ph.D. Scholars', value: '120+', icon: '🎓' },
            { label: 'Research Labs', value: '40+', icon: '🔬' },
            { label: 'Industry Partners', value: '25+', icon: '🤝' },
          ].map(s => (
            <div key={s.label} className="research-stat-card">
              <span>{s.icon}</span>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Research Areas */}
        <section className="page-section">
          <h2 className="page-section-title">Research Areas</h2>
          <div className="research-areas-grid">
            {researchAreas.map(r => (
              <div key={r.area} className="research-area-card">
                <span className="ra-icon">{r.icon}</span>
                <h3>{r.area}</h3>
                <p className="ra-dept">{r.dept}</p>
                <div className="ra-stats">
                  <span>🔬 {r.projects} Projects</span>
                  <span>📄 {r.publications} Papers</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Funded Projects */}
        <section className="page-section">
          <h2 className="page-section-title">Funded Research Projects</h2>
          <div className="funded-projects">
            {fundedProjects.map((p, i) => (
              <div key={i} className="funded-card">
                <div className="funded-header">
                  <h3>{p.title}</h3>
                  <span className="funded-amount">{p.amount}</span>
                </div>
                <div className="funded-meta">
                  <span>🏛️ {p.agency}</span>
                  <span>👤 PI: {p.pi}</span>
                  <span>📅 {p.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Publications */}
        <section className="page-section">
          <h2 className="page-section-title">Recent Publications</h2>
          <div className="publications-list">
            {publications.map((p, i) => (
              <div key={i} className="pub-card">
                <div className="pub-year">{p.year}</div>
                <div className="pub-body">
                  <h3>{p.title}</h3>
                  <p className="pub-authors">{p.authors}</p>
                  <div className="pub-meta">
                    <span className="pub-journal">📰 {p.journal}</span>
                    <span className="pub-impact">Impact Factor: {p.impact}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Research Centers */}
        <section className="page-section">
          <h2 className="page-section-title">Research Centers & Labs</h2>
          <div className="research-centers-grid">
            {[
              { name: 'Centre of Excellence in AI & ML', dept: 'CSE', icon: '🤖', desc: '50 high-performance workstations, GPU clusters, and deep learning frameworks.' },
              { name: 'Smart Grid Research Lab', dept: 'EE', icon: '⚡', desc: 'Real-time power system simulator, SCADA systems, and renewable energy testbed.' },
              { name: 'Advanced Manufacturing Lab', dept: 'ME', icon: '⚙️', desc: '3D printers, CNC machines, and Industry 4.0 automation systems.' },
              { name: 'Cyber Security Lab', dept: 'CSE/IT', icon: '🔐', desc: 'Penetration testing tools, network forensics, and blockchain development.' },
              { name: 'VLSI Design Lab', dept: 'EC', icon: '📡', desc: 'Cadence, Synopsys EDA tools, FPGA boards, and chip design workstations.' },
              { name: 'Structural Testing Lab', dept: 'CE', icon: '🏗️', desc: 'Universal testing machine, seismic simulation, and material testing equipment.' },
            ].map(c => (
              <div key={c.name} className="research-center-card">
                <span className="rc-icon">{c.icon}</span>
                <h3>{c.name}</h3>
                <p className="rc-dept">{c.dept} Department</p>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
