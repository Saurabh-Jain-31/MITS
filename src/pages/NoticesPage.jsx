import { useState } from 'react';
import { Calendar, Bookmark, BookmarkCheck, Search } from 'lucide-react';
import PageHero from '../components/PageHero';
import { announcements } from '../data/mitsData';
import { useApp } from '../context/AppContext';

const allNotices = [
  ...announcements,
  { id: 9, title: 'Ph.D. Admission 2026 — Applications Invited', tag: 'Admission', tagColor: 'blue', date: '2026-02-28', urgent: false, desc: 'MITS-DU invites applications for Ph.D. programs in all engineering and science departments for the academic year 2026-27.' },
  { id: 10, title: 'Anti-Ragging Committee Notice', tag: 'Important', tagColor: 'red', date: '2026-02-25', urgent: true, desc: 'Zero tolerance policy on ragging. Students are advised to report any incident to the anti-ragging committee immediately.' },
  { id: 11, title: 'Library Timing Change — Effective March 1', tag: 'General', tagColor: 'orange', date: '2026-02-22', urgent: false, desc: 'Central library will now remain open from 8:00 AM to 10:00 PM on all working days.' },
  { id: 12, title: 'Guest Lecture — Dr. Rajesh Kumar, IIT Delhi', tag: 'Event', tagColor: 'blue', date: '2026-02-20', urgent: false, desc: 'Expert lecture on "Future of AI in Engineering" by Dr. Rajesh Kumar, Professor, IIT Delhi on March 5, 2026.' },
];

const tagColors = {
  red: { bg: 'rgba(229,57,53,0.1)', color: '#e53935' },
  blue: { bg: 'rgba(26,35,126,0.1)', color: '#1a237e' },
  green: { bg: 'rgba(0,137,123,0.1)', color: '#00897b' },
  orange: { bg: 'rgba(255,111,0,0.1)', color: '#ff6f00' },
};

const categories = ['All', 'Exam', 'Event', 'Placement', 'Result', 'Admission', 'Important', 'General', 'Recruitment'];

export default function NoticesPage() {
  const { toggleBookmark, isBookmarked } = useApp();
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('All');

  const filtered = allNotices.filter(n => {
    const matchTag = activeTag === 'All' || n.tag === activeTag;
    const matchSearch = !search || n.title.toLowerCase().includes(search.toLowerCase());
    return matchTag && matchSearch;
  });

  return (
    <div className="notices-page">
      <PageHero
        title="Notices & Announcements"
        subtitle="Stay updated with the latest news, exam schedules, events, and important announcements from MITS."
        breadcrumbs={[{ label: 'Notices' }]}
        bg="orange"
      />
      <div className="container page-container">

        {/* Filters */}
        <div className="notices-filters">
          <div className="filter-search">
            <Search size={16} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search notices..." className="filter-input" />
          </div>
          <div className="filter-tags">
            {categories.map(c => (
              <button key={c} className={`filter-btn${activeTag === c ? ' active' : ''}`} onClick={() => setActiveTag(c)}>{c}</button>
            ))}
          </div>
        </div>

        {/* Notices */}
        <div className="notices-list">
          {filtered.length === 0 && <div className="no-results"><p>No notices found.</p></div>}
          {filtered.map(n => {
            const tc = tagColors[n.tagColor] || tagColors.blue;
            const bookmarked = isBookmarked(n.id, 'announcement');
            return (
              <div key={n.id} className={`notice-row${n.urgent ? ' urgent' : ''}`}>
                <div className="notice-row-left">
                  <span className="notice-tag" style={{ background: tc.bg, color: tc.color }}>{n.tag}</span>
                  {n.urgent && <span className="urgent-tag">🔴 Urgent</span>}
                </div>
                <div className="notice-row-body">
                  <h3>{n.title}</h3>
                  <p>{n.desc}</p>
                  <span className="notice-date"><Calendar size={13} /> {n.date}</span>
                </div>
                <button className={`bookmark-btn${bookmarked ? ' active' : ''}`}
                  onClick={() => toggleBookmark({ id: n.id, type: 'announcement', title: n.title })}>
                  {bookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
