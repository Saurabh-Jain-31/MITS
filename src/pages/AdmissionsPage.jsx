import PageHero from '../components/PageHero';

const steps = [
  { step: 1, title: 'Appear in JEE Main / MP PET', desc: 'Qualify JEE Main (for B.E./B.Tech.) or MP PET conducted by Madhya Pradesh Professional Examination Board (MPPEB).' },
  { step: 2, title: 'Register on MP DTE Portal', desc: 'Visit the MP Directorate of Technical Education (DTE) portal and complete online registration with required documents.' },
  { step: 3, title: 'Participate in Counselling', desc: 'Attend MP DTE online counselling rounds. Fill choices of institute and branch in order of preference.' },
  { step: 4, title: 'Seat Allotment', desc: 'Seats are allotted based on merit rank, category, and branch preference. Check allotment on DTE portal.' },
  { step: 5, title: 'Document Verification', desc: 'Report to MITS with original documents for verification. Pay admission fee to confirm seat.' },
  { step: 6, title: 'Enrollment & Orientation', desc: 'Complete enrollment formalities, collect ID card, and attend orientation program.' },
];

const fees = [
  { program: 'B.E. (All Branches)', tuition: '₹ 72,000/year', hostel: '₹ 45,000/year', total: '₹ 1,17,000/year' },
  { program: 'B.Arch.', tuition: '₹ 80,000/year', hostel: '₹ 45,000/year', total: '₹ 1,25,000/year' },
  { program: 'M.Tech.', tuition: '₹ 85,000/year', hostel: '₹ 45,000/year', total: '₹ 1,30,000/year' },
  { program: 'M.B.A.', tuition: '₹ 90,000/year', hostel: '₹ 45,000/year', total: '₹ 1,35,000/year' },
  { program: 'M.C.A.', tuition: '₹ 75,000/year', hostel: '₹ 45,000/year', total: '₹ 1,20,000/year' },
  { program: 'Ph.D.', tuition: '₹ 30,000/year', hostel: '₹ 45,000/year', total: '₹ 75,000/year' },
];

export default function AdmissionsPage() {
  return (
    <div className="admissions-page">
      <PageHero
        title="Admissions 2026"
        subtitle="Join MITS Gwalior — one of India's premier technical institutions. Applications open for B.E., M.Tech., MBA, MCA and Ph.D. programs."
        breadcrumbs={[{ label: 'Admissions' }]}
        bg="orange"
      />
      <div className="container page-container">

        {/* Important Dates */}
        <section className="page-section">
          <h2 className="page-section-title">Important Dates 2026</h2>
          <div className="dates-grid">
            {[
              { event: 'JEE Main Session 1', date: 'January 2026', status: 'completed' },
              { event: 'JEE Main Session 2', date: 'April 2026', status: 'upcoming' },
              { event: 'MP DTE Registration Opens', date: 'May 2026', status: 'upcoming' },
              { event: 'MP DTE Counselling Round 1', date: 'June 2026', status: 'upcoming' },
              { event: 'MP DTE Counselling Round 2', date: 'July 2026', status: 'upcoming' },
              { event: 'Classes Begin', date: 'August 2026', status: 'upcoming' },
            ].map(d => (
              <div key={d.event} className={`date-card date-${d.status}`}>
                <div className="date-status">{d.status === 'completed' ? '✅ Completed' : '🔜 Upcoming'}</div>
                <h3>{d.event}</h3>
                <p>{d.date}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Admission Process */}
        <section className="page-section">
          <h2 className="page-section-title">Admission Process (B.E.)</h2>
          <div className="steps-list">
            {steps.map(s => (
              <div key={s.step} className="step-item">
                <div className="step-num">{s.step}</div>
                <div className="step-body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Eligibility */}
        <section className="page-section">
          <h2 className="page-section-title">Eligibility Criteria</h2>
          <div className="eligibility-grid">
            {[
              { program: 'B.E.', criteria: ['10+2 with Physics, Chemistry, Mathematics', 'Minimum 45% marks (40% for SC/ST)', 'Valid JEE Main score or MP PET rank', 'Age: 17–25 years'] },
              { program: 'B.Arch.', criteria: ['10+2 with Mathematics', 'Minimum 50% marks', 'Valid NATA score', 'Age: 17–25 years'] },
              { program: 'M.Tech.', criteria: ['B.E./B.Tech. in relevant branch', 'Minimum 55% marks', 'Valid GATE score preferred', 'MP PET PG score'] },
              { program: 'M.B.A.', criteria: ['Any Bachelor\'s degree', 'Minimum 50% marks', 'Valid CAT/MAT/CMAT score', 'MP PET MBA score'] },
              { program: 'M.C.A.', criteria: ['B.Sc./BCA/B.E. with Mathematics', 'Minimum 50% marks', 'MP PET MCA score'], },
              { program: 'Ph.D.', criteria: ['M.Tech./M.E. or equivalent', 'Minimum 55% marks', 'Valid NET/GATE score', 'Entrance test by MITS-DU'] },
            ].map(e => (
              <div key={e.program} className="eligibility-card">
                <div className="elig-degree">{e.program}</div>
                <ul>{e.criteria.map((c, i) => <li key={i}>{c}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* Fee Structure */}
        <section className="page-section">
          <h2 className="page-section-title">Fee Structure 2025–26</h2>
          <p className="page-section-desc">Approximate fee structure. Actual fees may vary. Scholarships available for meritorious and economically weaker students.</p>
          <div className="fee-table-wrap">
            <table className="fee-table">
              <thead><tr><th>Program</th><th>Tuition Fee</th><th>Hostel Fee</th><th>Total (Approx.)</th></tr></thead>
              <tbody>
                {fees.map(f => (
                  <tr key={f.program}><td><strong>{f.program}</strong></td><td>{f.tuition}</td><td>{f.hostel}</td><td className="fee-total">{f.total}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fee-note">* Additional charges: Registration fee ₹5,000, Exam fee ₹2,000/semester, Library fee ₹1,000/year</p>
        </section>

        {/* Scholarships */}
        <section className="page-section">
          <h2 className="page-section-title">Scholarships & Financial Aid</h2>
          <div className="scholarship-grid">
            {[
              { name: 'Merit Scholarship', desc: 'Top 10% students in each branch get 25% tuition fee waiver', icon: '🥇' },
              { name: 'SC/ST Scholarship', desc: 'Full fee waiver for SC/ST students as per MP Govt. norms', icon: '🤝' },
              { name: 'OBC Scholarship', desc: 'Fee concession for OBC students as per state government policy', icon: '📋' },
              { name: 'EWS Scholarship', desc: 'Financial assistance for Economically Weaker Section students', icon: '💰' },
              { name: 'Sports Quota', desc: 'Fee concession for national/state level sports achievers', icon: '🏆' },
              { name: 'Central Govt. Schemes', desc: 'NSP, PMSS, and other central government scholarship schemes', icon: '🏛️' },
            ].map(s => (
              <div key={s.name} className="scholarship-card">
                <span>{s.icon}</span>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
