import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Search, Filter, Users, Clock, ChevronRight, Zap } from 'lucide-react';

export default function Explore() {
  const { problems, user, joinProblem, DOMAINS } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [domainFilter, setDomainFilter] = useState('All');

  const filtered = problems.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.toLowerCase());
    const matchDomain = domainFilter === 'All' || p.domain === domainFilter;
    return matchSearch && matchDomain;
  });

  const handleJoin = (e, p) => {
    e.stopPropagation();
    if (!user) return navigate('/login');
    if (user.role !== 'user') return alert('Only participants can join challenges.');
    const ok = joinProblem(p.id);
    if (!ok) alert('You have already joined this challenge!');
    else alert(`🎉 Successfully joined "${p.title}"! Check your dashboard for team info.`);
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Explore Problems</h1>
          <p className="page-subtitle">Find real-world challenges that match your skills and passion.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar glass-panel">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search problems..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-chips">
          <button
            className={`chip ${domainFilter === 'All' ? 'chip-active' : ''}`}
            onClick={() => setDomainFilter('All')}
          >All</button>
          {DOMAINS.map(d => (
            <button
              key={d}
              className={`chip ${domainFilter === d ? 'chip-active' : ''}`}
              onClick={() => setDomainFilter(d)}
            >{d}</button>
          ))}
        </div>
      </div>

      {/* Problem cards */}
      <div className="grid-3" style={{ marginTop: '24px' }}>
        {filtered.map(p => (
          <div key={p.id} className="glass-card problem-card" onClick={() => navigate(`/problem/${p.id}`)}>
            <div className="problem-card-header">
              <span className={`badge badge-${p.domain?.toLowerCase().replace(/\s/g, '')}`}>{p.domain}</span>
              <span className="badge badge-active">{p.status}</span>
            </div>
            <h3 className="problem-card-title">{p.title}</h3>
            <p className="problem-card-org">by {p.org}</p>
            <p className="problem-card-desc">{p.description?.substring(0, 120)}...</p>
            <div className="problem-card-footer">
              <div className="problem-card-meta">
                <span><Users size={14} /> {p.members} joined</span>
                <span><Clock size={14} /> {p.createdAt}</span>
              </div>
              {user?.role === 'user' && (
                <button className="btn btn-primary btn-sm" onClick={(e) => handleJoin(e, p)}>
                  Join <ChevronRight size={14} />
                </button>
              )}
            </div>
            {p.aiBreakdown && (
              <div className="ai-tag">
                <Zap size={12} /> AI Breakdown Available
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No problems match your search. Try different keywords or filters.</p>
        </div>
      )}
    </div>
  );
}
