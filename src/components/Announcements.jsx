import { useState } from 'react';
import { Bell, Calendar, ArrowRight, Bookmark, BookmarkCheck } from 'lucide-react';
import { announcements } from '../data/mitsData';
import { useApp } from '../context/AppContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const tagColors = {
  red: { bg: 'rgba(229,57,53,0.1)', color: '#e53935' },
  blue: { bg: 'rgba(26,35,126,0.1)', color: '#1a237e' },
  green: { bg: 'rgba(0,137,123,0.1)', color: '#00897b' },
  orange: { bg: 'rgba(255,111,0,0.1)', color: '#ff6f00' },
};

export default function Announcements() {
  const { toggleBookmark, isBookmarked } = useApp();
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? announcements : announcements.slice(0, 4);
  const gridRef = useScrollReveal();

  return (
    <section id="announcements" className="section announcements-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Updates</div>
          <h2 className="section-title">Announcements & <span>Notices</span></h2>
          <p className="section-desc">Stay updated with the latest news, exam schedules, and events.</p>
        </div>

        <div className="announcements-grid reveal" ref={gridRef}>
          {visible.map(ann => {
            const tc = tagColors[ann.tagColor] || tagColors.blue;
            const bookmarked = isBookmarked(ann.id, 'announcement');
            return (
              <div key={ann.id} className={`ann-card${ann.urgent ? ' urgent' : ''}`}>
                {ann.urgent && <div className="urgent-ribbon">Urgent</div>}
                <div className="ann-top">
                  <span className="ann-tag" style={{ background: tc.bg, color: tc.color }}>
                    {ann.tag}
                  </span>
                  <button
                    className={`bookmark-btn${bookmarked ? ' active' : ''}`}
                    onClick={() => toggleBookmark({ id: ann.id, type: 'announcement', title: ann.title })}
                    aria-label="Bookmark"
                  >
                    {bookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                  </button>
                </div>
                <h3 className="ann-title">{ann.title}</h3>
                <p className="ann-desc">{ann.desc}</p>
                <div className="ann-footer">
                  <span className="ann-date"><Calendar size={13} /> {ann.date}</span>
                  <button className="ann-read-more">Read more <ArrowRight size={13} /></button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="view-all-wrap">
          <button className="btn btn-outline" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show Less' : 'View All Notices'} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
