import { useState } from 'react';
import { Download, ChevronDown, ChevronUp, BookOpen, Calculator } from 'lucide-react';
import PageHero from '../components/PageHero';
import CGPACalculator from '../components/CGPACalculator';
import { schemes } from '../data/mitsData';

const programs = [
  { degree: 'B.E.', branches: ['Computer Science & Engineering', 'Information Technology', 'Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering', 'Electronics & Communication', 'Chemical Engineering', 'Automobile Engineering'], duration: '4 Years', seats: '60–120 per branch' },
  { degree: 'B.Arch.', branches: ['Architecture & Planning'], duration: '5 Years', seats: '40' },
  { degree: 'M.Tech.', branches: ['Computer Science', 'VLSI Design', 'Structural Engineering', 'Power Systems', 'Manufacturing Technology', 'Thermal Engineering'], duration: '2 Years', seats: '18–24 per branch' },
  { degree: 'M.B.A.', branches: ['Finance', 'Marketing', 'Human Resources', 'Operations Management'], duration: '2 Years', seats: '60' },
  { degree: 'M.C.A.', branches: ['Computer Applications'], duration: '2 Years', seats: '60' },
  { degree: 'Ph.D.', branches: ['All Engineering & Science Departments'], duration: '3–5 Years', seats: 'As per availability' },
];

const branches = ['CSE', 'IT', 'ME'];

export default function AcademicsPage() {
  const [activeBranch, setActiveBranch] = useState('CSE');
  const [openSem, setOpenSem] = useState(null);
  const data = schemes[activeBranch];

  return (
    <div className="academics-page">
      <PageHero
        title="Academics"
        subtitle="Comprehensive programs, modern curriculum, and world-class faculty to shape tomorrow's engineers."
        breadcrumbs={[{ label: 'Academics' }]}
        bg="teal"
      />

      <div className="container page-container">

        {/* Programs */}
        <section className="page-section" id="programs">
          <h2 className="page-section-title">Programs Offered</h2>
          <div className="programs-grid">
            {programs.map(p => (
              <div key={p.degree} className="program-card">
                <div className="program-degree">{p.degree}</div>
                <div className="program-meta">
                  <span>⏱ {p.duration}</span>
                  <span>💺 {p.seats}</span>
                </div>
                <ul className="program-branches">
                  {p.branches.map(b => <li key={b}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Schemes */}
        <section className="page-section" id="schemes">
          <h2 className="page-section-title">Schemes & Syllabus</h2>
          <p className="page-section-desc">Semester-wise subject breakdown for each branch. Download PDFs for offline access.</p>
          <div className="branch-filter">
            {branches.map(b => (
              <button key={b} className={`branch-btn${activeBranch === b ? ' active' : ''}`}
                onClick={() => { setActiveBranch(b); setOpenSem(null); }}>{b}</button>
            ))}
            <span className="branch-note">More branches coming soon</span>
          </div>
          <div className="sem-accordion">
            {data.semesters.map(sem => (
              <div key={sem.sem} className={`sem-item${openSem === sem.sem ? ' open' : ''}`}>
                <button className="sem-header" onClick={() => setOpenSem(openSem === sem.sem ? null : sem.sem)}>
                  <div className="sem-title">
                    <span className="sem-num">Semester {sem.sem}</span>
                    <span className="sem-count">{sem.subjects.length} subjects</span>
                  </div>
                  <div className="sem-actions">
                    <button className="btn-download" onClick={e => { e.stopPropagation(); alert('PDF download coming soon!'); }}>
                      <Download size={14} /> PDF
                    </button>
                    {openSem === sem.sem ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>
                {openSem === sem.sem && (
                  <div className="sem-body">
                    <div className="subjects-grid">
                      {sem.subjects.map((sub, i) => (
                        <div key={i} className="subject-chip"><BookOpen size={14} /><span>{sub}</span></div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Academic Calendar */}
        <section className="page-section" id="calendar">
          <h2 className="page-section-title">Academic Calendar 2025–26</h2>
          <div className="calendar-table-wrap">
            <table className="cal-table">
              <thead><tr><th>Event</th><th>Date</th><th>Remarks</th></tr></thead>
              <tbody>
                {[
                  ['Odd Semester Begins', 'July 15, 2025', 'All UG & PG programs'],
                  ['Mid Semester Exam (Odd)', 'September 15–25, 2025', 'As per timetable'],
                  ['Diwali Break', 'October 20–25, 2025', 'Holiday'],
                  ['End Semester Exam (Odd)', 'November 20 – December 5, 2025', 'As per timetable'],
                  ['Winter Break', 'December 6–31, 2025', 'Holiday'],
                  ['Even Semester Begins', 'January 2, 2026', 'All UG & PG programs'],
                  ['Mid Semester Exam (Even)', 'March 2–12, 2026', 'As per timetable'],
                  ['INNOVATE 2026 Techfest', 'April 10–12, 2026', 'Annual Technical Festival'],
                  ['End Semester Exam (Even)', 'May 5–20, 2026', 'As per timetable'],
                  ['Result Declaration', 'June 15, 2026', 'Tentative'],
                  ['Summer Vacation', 'May 25 – July 14, 2026', 'Holiday'],
                ].map(([event, date, rem], i) => (
                  <tr key={i}><td>{event}</td><td>{date}</td><td>{rem}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Examination */}
        <section className="page-section" id="exam">
          <h2 className="page-section-title">Examination System</h2>
          <div className="exam-grid">
            {[
              { title: 'Continuous Assessment', icon: '📝', desc: 'Regular assignments, quizzes, and class tests contributing 30% to final grade.' },
              { title: 'Mid Semester Exam', icon: '📋', desc: 'Conducted mid-semester covering first half of syllabus. Carries 20% weightage.' },
              { title: 'End Semester Exam', icon: '📄', desc: 'Comprehensive exam covering full syllabus. Carries 50% weightage.' },
              { title: 'Practical / Lab', icon: '🔬', desc: 'Lab work, viva, and practical exams evaluated separately each semester.' },
              { title: 'Grading System', icon: '🏆', desc: '10-point grading: O(10), A+(9), A(8), B+(7), B(6), C(5), F(0).' },
              { title: 'SGPA / CGPA', icon: '📊', desc: 'Semester GPA and Cumulative GPA calculated based on credit-weighted grades.' },
            ].map(e => (
              <div key={e.title} className="exam-card">
                <span className="exam-icon">{e.icon}</span>
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CGPA Calculator */}
        <section className="page-section" id="cgpa">
          <h2 className="page-section-title">GPA / CGPA Calculator</h2>
          <CGPACalculator embedded />
        </section>

      </div>
    </div>
  );
}
