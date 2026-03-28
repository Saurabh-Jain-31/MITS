import { useState } from 'react';
import { Plus, Trash2, Calculator } from 'lucide-react';

const gradePoints = { 'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5, 'F': 0 };

export default function CGPACalculator() {
  const [semesters, setSemesters] = useState([
    { id: 1, sgpa: '', credits: '' },
    { id: 2, sgpa: '', credits: '' },
  ]);
  const [cgpa, setCgpa] = useState(null);

  // Grade calculator state
  const [subjects, setSubjects] = useState([
    { id: 1, name: '', grade: 'A', credits: '' },
  ]);
  const [sgpa, setSgpa] = useState(null);

  const addSem = () => setSemesters(prev => [...prev, { id: Date.now(), sgpa: '', credits: '' }]);
  const removeSem = (id) => setSemesters(prev => prev.filter(s => s.id !== id));
  const updateSem = (id, field, val) => setSemesters(prev => prev.map(s => s.id === id ? { ...s, [field]: val } : s));

  const calcCGPA = () => {
    let totalPoints = 0, totalCredits = 0;
    for (const s of semesters) {
      const sgpa = parseFloat(s.sgpa);
      const cr = parseFloat(s.credits);
      if (!isNaN(sgpa) && !isNaN(cr) && cr > 0) {
        totalPoints += sgpa * cr;
        totalCredits += cr;
      }
    }
    setCgpa(totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : null);
  };

  const addSubject = () => setSubjects(prev => [...prev, { id: Date.now(), name: '', grade: 'A', credits: '' }]);
  const removeSubject = (id) => setSubjects(prev => prev.filter(s => s.id !== id));
  const updateSubject = (id, field, val) => setSubjects(prev => prev.map(s => s.id === id ? { ...s, [field]: val } : s));

  const calcSGPA = () => {
    let totalPoints = 0, totalCredits = 0;
    for (const s of subjects) {
      const gp = gradePoints[s.grade] ?? 0;
      const cr = parseFloat(s.credits);
      if (!isNaN(cr) && cr > 0) {
        totalPoints += gp * cr;
        totalCredits += cr;
      }
    }
    setSgpa(totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : null);
  };

  const getColor = (val) => {
    const v = parseFloat(val);
    if (v >= 9) return '#00897b';
    if (v >= 7) return '#1a237e';
    if (v >= 5) return '#ff6f00';
    return '#e53935';
  };

  return (
    <section id="tools" className="section cgpa-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Tools</div>
          <h2 className="section-title">GPA / CGPA <span>Calculator</span></h2>
          <p className="section-desc">Calculate your SGPA from grades or CGPA from multiple semesters.</p>
        </div>

        <div className="calc-grid">
          {/* SGPA Calculator */}
          <div className="calc-card">
            <h3 className="calc-title"><Calculator size={18} /> SGPA Calculator</h3>
            <div className="calc-table-head">
              <span>Subject</span><span>Grade</span><span>Credits</span><span></span>
            </div>
            {subjects.map(sub => (
              <div key={sub.id} className="calc-row">
                <input className="calc-input" placeholder="Subject name" value={sub.name}
                  onChange={e => updateSubject(sub.id, 'name', e.target.value)} />
                <select className="calc-select" value={sub.grade}
                  onChange={e => updateSubject(sub.id, 'grade', e.target.value)}>
                  {Object.keys(gradePoints).map(g => <option key={g}>{g}</option>)}
                </select>
                <input className="calc-input small" type="number" placeholder="Cr" min="1" max="6"
                  value={sub.credits} onChange={e => updateSubject(sub.id, 'credits', e.target.value)} />
                <button className="calc-remove" onClick={() => removeSubject(sub.id)}><Trash2 size={14} /></button>
              </div>
            ))}
            <div className="calc-actions">
              <button className="btn-add-row" onClick={addSubject}><Plus size={14} /> Add Subject</button>
              <button className="btn btn-primary" onClick={calcSGPA}>Calculate SGPA</button>
            </div>
            {sgpa && (
              <div className="calc-result" style={{ '--res-color': getColor(sgpa) }}>
                <span>Your SGPA</span>
                <strong>{sgpa}</strong>
                <span className="res-grade">{parseFloat(sgpa) >= 9 ? 'Outstanding' : parseFloat(sgpa) >= 7 ? 'Good' : parseFloat(sgpa) >= 5 ? 'Average' : 'Needs Improvement'}</span>
              </div>
            )}
          </div>

          {/* CGPA Calculator */}
          <div className="calc-card">
            <h3 className="calc-title"><Calculator size={18} /> CGPA Calculator</h3>
            <div className="calc-table-head">
              <span>Semester</span><span>SGPA</span><span>Credits</span><span></span>
            </div>
            {semesters.map((sem, i) => (
              <div key={sem.id} className="calc-row">
                <span className="sem-label">Sem {i + 1}</span>
                <input className="calc-input small" type="number" placeholder="SGPA" min="0" max="10" step="0.01"
                  value={sem.sgpa} onChange={e => updateSem(sem.id, 'sgpa', e.target.value)} />
                <input className="calc-input small" type="number" placeholder="Credits" min="1"
                  value={sem.credits} onChange={e => updateSem(sem.id, 'credits', e.target.value)} />
                <button className="calc-remove" onClick={() => removeSem(sem.id)}><Trash2 size={14} /></button>
              </div>
            ))}
            <div className="calc-actions">
              <button className="btn-add-row" onClick={addSem}><Plus size={14} /> Add Semester</button>
              <button className="btn btn-primary" onClick={calcCGPA}>Calculate CGPA</button>
            </div>
            {cgpa && (
              <div className="calc-result" style={{ '--res-color': getColor(cgpa) }}>
                <span>Your CGPA</span>
                <strong>{cgpa}</strong>
                <span className="res-grade">{parseFloat(cgpa) >= 9 ? 'Outstanding' : parseFloat(cgpa) >= 7 ? 'Good' : parseFloat(cgpa) >= 5 ? 'Average' : 'Needs Improvement'}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
