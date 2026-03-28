import { useEffect, useRef, useState } from 'react';
import { stats } from '../data/mitsData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function CountUp({ end, display }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const steps = 50;
        const duration = 1500;
        const increment = end / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(current));
        }, duration / steps);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  // Once animation done, show the display string (e.g. "8,500+")
  const suffix = display.replace(/[\d,]/g, ''); // extract non-numeric suffix like + or %
  return <span ref={ref}>{count >= end ? display : count.toLocaleString() + suffix}</span>;
}

export default function About() {
  const textRef = useScrollReveal();
  const visualRef = useScrollReveal();
  const statsRef = useScrollReveal();

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-text reveal" ref={textRef}>
            <div className="section-tag">About MITS</div>
            <h2 className="section-title">65+ Years of <span>Academic Excellence</span></h2>
            <p className="about-desc">
              Madhav Institute of Technology & Science, Gwalior is a premier Deemed University
              established in 1957. Accredited with NAAC A++ grade, MITS has been a beacon of
              technical education in Central India, producing industry-ready engineers and innovators.
            </p>
            <p className="about-desc">
              With state-of-the-art infrastructure, world-class faculty, and strong industry
              connections, MITS offers an unparalleled learning environment for over 8,500 students
              across 15+ departments.
            </p>
            <div className="about-highlights">
              {['NAAC A++ Accredited', 'Deemed University', 'NBA Accredited Programs', 'NIRF Ranked'].map(h => (
                <div key={h} className="highlight-chip">
                  <span className="chip-dot" />
                  {h}
                </div>
              ))}
            </div>
          </div>

          <div className="about-visual reveal" ref={visualRef}>
            <div className="about-card-main">
              <div className="about-img-placeholder">
                <div className="campus-icon">🏛️</div>
                <p>MITS Campus</p>
                <span>Gola Ka Mandir, Gwalior</span>
              </div>
            </div>
            <div className="about-card-float float1">
              <span className="float-emoji">🏆</span>
              <div><strong>NAAC A++</strong><p>Highest Grade</p></div>
            </div>
            <div className="about-card-float float2">
              <span className="float-emoji">🎓</span>
              <div><strong>8,500+</strong><p>Students</p></div>
            </div>
          </div>
        </div>

        <div className="stats-grid reveal" ref={statsRef}>
          {stats.map(stat => (
            <div key={stat.label} className="stat-card">
              <span className="stat-icon">{stat.icon}</span>
              <div className="stat-value">
                <CountUp end={stat.value} display={stat.display} />
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
