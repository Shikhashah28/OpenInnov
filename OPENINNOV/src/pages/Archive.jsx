import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Archive as ArchiveIcon, Search, Award, Calendar, Building2 } from 'lucide-react';

export default function Archive() {
  const { archive, DOMAINS } = useApp();
  const [search, setSearch] = useState('');
  const [domainFilter, setDomainFilter] = useState('All');

  const filtered = archive.filter(a => {
    const matchSearch = a.problemTitle.toLowerCase().includes(search.toLowerCase()) ||
      a.teamName.toLowerCase().includes(search.toLowerCase());
    const matchDomain = domainFilter === 'All' || a.domain === domainFilter;
    return matchSearch && matchDomain;
  });

  const statusColor = (status) => {
    switch (status) {
      case 'Deployed': return 'badge-active';
      case 'Adopted': return 'badge-indigo';
      default: return 'badge-pending';
    }
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Solution Archive</h1>
          <p className="page-subtitle">Browse past problems, teams, and deployed solutions.</p>
        </div>
      </div>

      <div className="filter-bar glass-panel">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search archive..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="filter-chips">
          <button className={`chip ${domainFilter === 'All' ? 'chip-active' : ''}`} onClick={() => setDomainFilter('All')}>All</button>
          {DOMAINS.map(d => (
            <button key={d} className={`chip ${domainFilter === d ? 'chip-active' : ''}`} onClick={() => setDomainFilter(d)}>{d}</button>
          ))}
        </div>
      </div>

      <div className="grid-3" style={{ marginTop: '24px' }}>
        {filtered.map(a => (
          <div key={a.id} className="glass-card archive-card">
            <div className="archive-card-header">
              <span className={`badge badge-${a.domain?.toLowerCase().replace(/\s/g, '')}`}>{a.domain}</span>
              <span className={`badge ${statusColor(a.status)}`}>{a.status}</span>
            </div>
            <h3>{a.problemTitle}</h3>
            <p className="archive-summary">{a.summary}</p>
            <div className="archive-meta">
              <span><Building2 size={14} /> {a.org}</span>
              <span><Award size={14} /> Team: {a.teamName}</span>
              <span><Calendar size={14} /> {a.year}</span>
            </div>
            <div className="archive-score">
              <div className="score-bar">
                <div className="score-fill" style={{ width: `${a.score}%` }} />
              </div>
              <span className="score-label">Score: {a.score}/100</span>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <ArchiveIcon size={48} color="var(--color-text-light)" />
          <p>No archived solutions match your search.</p>
        </div>
      )}
    </div>
  );
}
