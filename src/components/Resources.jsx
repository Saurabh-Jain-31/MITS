import { useState } from 'react';
import { Download, Bookmark, BookmarkCheck, FileText, Search } from 'lucide-react';
import { resources } from '../data/mitsData';
import { useApp } from '../context/AppContext';

const categories = ['All', 'PYQ', 'Notes', 'Lab Manual', 'Placement'];
const branches = ['All', 'CSE', 'IT', 'ME'];

export default function Resources() {
  const { toggleBookmark, isBookmarked } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBranch, setActiveBranch] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = resources.filter(r => {
    const matchCat = activeCategory === 'All' || r.category === activeCategory;
    const matchBranch = activeBranch === 'All' || r.branch === activeBranch || r.branch === 'All';
    const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchBranch && matchSearch;
  });

  const catIcons = { PYQ: '📝', Notes: '📚', 'Lab Manual': '🔬', Placement: '💼' };

  return (
    <section id="resources" className="section resources-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Resources</div>
          <h2 className="section-title">Student <span>Resources</span></h2>
          <p className="section-desc">Access notes, PYQs, lab manuals, and placement material — all in one place.</p>
        </div>

        {/* Filters */}
        <div className="resources-filters">
          <div className="filter-search">
            <Search size={16} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search resources..."
              className="filter-input"
            />
          </div>
          <div className="filter-row">
            <div className="filter-group">
              {categories.map(c => (
                <button key={c} className={`filter-btn${activeCategory === c ? ' active' : ''}`}
                  onClick={() => setActiveCategory(c)}>
                  {catIcons[c] && <span>{catIcons[c]}</span>} {c}
                </button>
              ))}
            </div>
            <div className="filter-group">
              {branches.map(b => (
                <button key={b} className={`filter-btn branch${activeBranch === b ? ' active' : ''}`}
                  onClick={() => setActiveBranch(b)}>
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Resource Cards */}
        <div className="resources-grid">
          {filtered.length === 0 && (
            <div className="no-results">
              <FileText size={40} />
              <p>No resources found. Try different filters.</p>
            </div>
          )}
          {filtered.map(res => {
            const bookmarked = isBookmarked(res.id, 'resource');
            return (
              <div key={res.id} className="resource-card">
                <div className="res-top">
                  <span className="res-category">{catIcons[res.category] || '📄'} {res.category}</span>
                  <button
                    className={`bookmark-btn${bookmarked ? ' active' : ''}`}
                    onClick={() => toggleBookmark({ id: res.id, type: 'resource', title: res.title })}
                    aria-label="Bookmark"
                  >
                    {bookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                  </button>
                </div>
                <h3 className="res-title">{res.title}</h3>
                <div className="res-meta">
                  {res.branch !== 'All' && <span className="res-branch">{res.branch}</span>}
                  {res.sem > 0 && <span className="res-sem">Sem {res.sem}</span>}
                  <span className="res-size">{res.size}</span>
                </div>
                <div className="res-footer">
                  <span className="res-downloads">↓ {res.downloads.toLocaleString()} downloads</span>
                  <button className="btn-download-res" onClick={() => alert('Download starting...')}>
                    <Download size={14} /> Download
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
