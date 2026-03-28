import { timeline } from '../data/mitsData';

const typeColors = {
  exam: { color: '#e53935', bg: 'rgba(229,57,53,0.1)', icon: '📝' },
  event: { color: '#1a237e', bg: 'rgba(26,35,126,0.1)', icon: '🎉' },
  result: { color: '#00897b', bg: 'rgba(0,137,123,0.1)', icon: '🏆' },
  deadline: { color: '#ff6f00', bg: 'rgba(255,111,0,0.1)', icon: '⏰' },
};

export default function Timeline() {
  return (
    <section id="timeline" className="section timeline-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Calendar</div>
          <h2 className="section-title">Academic <span>Timeline</span></h2>
          <p className="section-desc">Key dates, exams, events, and deadlines for the current semester.</p>
        </div>

        <div className="timeline-wrap">
          <div className="timeline-line" />
          {timeline.map((item, i) => {
            const tc = typeColors[item.type] || typeColors.event;
            return (
              <div key={i} className={`timeline-item${i % 2 === 0 ? ' left' : ' right'}`}>
                <div className="timeline-dot" style={{ background: tc.color }}>
                  <span>{tc.icon}</span>
                </div>
                <div className="timeline-card" style={{ '--tl-color': tc.color }}>
                  <span className="tl-tag" style={{ background: tc.bg, color: tc.color }}>
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </span>
                  <h3 className="tl-event">{item.event}</h3>
                  <p className="tl-date">{item.date}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
