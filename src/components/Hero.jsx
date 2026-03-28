import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Calendar, Bell, Award, ChevronDown } from 'lucide-react';

const words = ['Innovation', 'Excellence', 'Technology', 'Future'];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setWordIdx(i => (i + 1) % words.length); setVisible(true); }, 400);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero-section">
      {/* Background */}
      <div className="hero-bg">
        <div className="hero-orb orb1" />
        <div className="hero-orb orb2" />
        <div className="hero-orb orb3" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          NAAC Accredited A++ | Deemed University
        </div>

        <h1 className="hero-title">
          Empowering Students<br />
          Through{' '}
          <span className={`hero-word${visible ? ' visible' : ''}`}>{words[wordIdx]}</span>
        </h1>

        <p className="hero-desc">
          Your one-stop portal for academic resources, schemes, timetables, results,
          and everything you need to excel at MITS Gwalior.
        </p>

        <div className="hero-actions">
          <button className="btn btn-accent" onClick={() => scrollTo('academics')}>
            Explore Academics <ArrowRight size={16} />
          </button>
          <button className="btn btn-ghost" onClick={() => scrollTo('resources')}>
            Student Resources
          </button>
        </div>

        {/* Quick Access Cards */}
        <div className="quick-access">
          {[
            { icon: <BookOpen size={20} />, label: 'Schemes / Syllabus', color: '#1a237e', target: 'academics' },
            { icon: <Calendar size={20} />, label: 'Timetable', color: '#1565c0', target: 'academics' },
            { icon: <Bell size={20} />, label: 'Notices', color: '#ff6f00', target: 'announcements' },
            { icon: <Award size={20} />, label: 'Results', color: '#00897b', target: 'announcements' },
          ].map(item => (
            <button key={item.label} className="quick-card" onClick={() => scrollTo(item.target)}
              style={{ '--card-color': item.color }}>
              <span className="quick-icon">{item.icon}</span>
              <span className="quick-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button className="scroll-indicator" onClick={() => scrollTo('about')} aria-label="Scroll down">
        <ChevronDown size={24} />
      </button>
    </section>
  );
}
