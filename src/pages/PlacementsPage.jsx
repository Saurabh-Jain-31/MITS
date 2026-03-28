import PageHero from '../components/PageHero';

const companies = [
  'TCS', 'Infosys', 'Wipro', 'HCL Technologies', 'Tech Mahindra', 'Cognizant',
  'Accenture', 'IBM', 'Capgemini', 'L&T Technology', 'BHEL', 'NTPC',
  'Tata Motors', 'Mahindra', 'Bosch', 'Siemens', 'ABB', 'Schneider Electric',
  'Amazon', 'Flipkart', 'Paytm', 'Byju\'s', 'Zomato', 'Ola',
  'DRDO', 'ISRO', 'BARC', 'HAL', 'BEL', 'GAIL',
];

const stats = [
  { label: 'Placement Rate', value: '92%', icon: '📈' },
  { label: 'Highest Package', value: '₹ 42 LPA', icon: '💰' },
  { label: 'Average Package', value: '₹ 6.8 LPA', icon: '💼' },
  { label: 'Companies Visited', value: '150+', icon: '🏢' },
  { label: 'Students Placed', value: '1,200+', icon: '🎓' },
  { label: 'PPO Offers', value: '85+', icon: '🤝' },
];

const yearData = [
  { year: '2024–25', placed: 1240, companies: 152, highest: '42 LPA', avg: '6.8 LPA', rate: '92%' },
  { year: '2023–24', placed: 1180, companies: 138, highest: '38 LPA', avg: '6.2 LPA', rate: '89%' },
  { year: '2022–23', placed: 1050, companies: 125, highest: '32 LPA', avg: '5.8 LPA', rate: '86%' },
  { year: '2021–22', placed: 920, companies: 110, highest: '28 LPA', avg: '5.2 LPA', rate: '83%' },
  { year: '2020–21', placed: 780, companies: 95, highest: '24 LPA', avg: '4.8 LPA', rate: '79%' },
];

export default function PlacementsPage() {
  return (
    <div className="placements-page">
      <PageHero
        title="Placements & Careers"
        subtitle="MITS has a strong placement record with 92% placement rate and top companies visiting every year."
        breadcrumbs={[{ label: 'Placements' }]}
        bg="green"
      />
      <div className="container page-container">

        {/* Stats */}
        <div className="placement-stats">
          {stats.map(s => (
            <div key={s.label} className="placement-stat-card">
              <span>{s.icon}</span>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Year-wise Data */}
        <section className="page-section">
          <h2 className="page-section-title">Year-wise Placement Statistics</h2>
          <div className="placement-table-wrap">
            <table className="placement-table">
              <thead>
                <tr><th>Year</th><th>Students Placed</th><th>Companies</th><th>Highest Package</th><th>Average Package</th><th>Placement Rate</th></tr>
              </thead>
              <tbody>
                {yearData.map(y => (
                  <tr key={y.year}>
                    <td><strong>{y.year}</strong></td>
                    <td>{y.placed}</td>
                    <td>{y.companies}</td>
                    <td className="pkg-high">{y.highest}</td>
                    <td>{y.avg}</td>
                    <td><span className="rate-badge">{y.rate}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Top Recruiters */}
        <section className="page-section">
          <h2 className="page-section-title">Our Recruiters</h2>
          <div className="recruiters-grid">
            {companies.map(c => (
              <div key={c} className="recruiter-chip">{c}</div>
            ))}
          </div>
        </section>

        {/* Training & Preparation */}
        <section className="page-section">
          <h2 className="page-section-title">Training & Placement Cell</h2>
          <div className="tpc-grid">
            {[
              { title: 'Aptitude Training', icon: '🧠', desc: 'Regular aptitude, reasoning, and verbal ability training sessions from 2nd year onwards.' },
              { title: 'Technical Workshops', icon: '💻', desc: 'Hands-on workshops on DSA, System Design, Web Dev, and domain-specific technologies.' },
              { title: 'Mock Interviews', icon: '🎤', desc: 'Regular mock technical and HR interviews with industry professionals and alumni.' },
              { title: 'Resume Building', icon: '📄', desc: 'Professional resume writing workshops and LinkedIn profile optimization sessions.' },
              { title: 'Industry Visits', icon: '🏭', desc: 'Regular industrial visits to top companies for practical exposure and networking.' },
              { title: 'Alumni Connect', icon: '🌐', desc: 'Strong alumni network of 25,000+ graduates helping with referrals and mentorship.' },
            ].map(t => (
              <div key={t.title} className="tpc-card">
                <span>{t.icon}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Branch-wise */}
        <section className="page-section">
          <h2 className="page-section-title">Branch-wise Placement (2024–25)</h2>
          <div className="branch-placement-grid">
            {[
              { branch: 'CSE', placed: 98, avg: '8.2 LPA', highest: '42 LPA' },
              { branch: 'IT', placed: 95, avg: '7.8 LPA', highest: '38 LPA' },
              { branch: 'EC', placed: 88, avg: '6.5 LPA', highest: '28 LPA' },
              { branch: 'EE', placed: 85, avg: '6.2 LPA', highest: '24 LPA' },
              { branch: 'ME', placed: 82, avg: '5.8 LPA', highest: '22 LPA' },
              { branch: 'CE', placed: 78, avg: '5.5 LPA', highest: '18 LPA' },
            ].map(b => (
              <div key={b.branch} className="branch-placement-card">
                <div className="bp-branch">{b.branch}</div>
                <div className="bp-rate">{b.placed}%</div>
                <div className="bp-meta">
                  <span>Avg: {b.avg}</span>
                  <span>Max: {b.highest}</span>
                </div>
                <div className="bp-bar"><div className="bp-fill" style={{ width: b.placed + '%' }} /></div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
