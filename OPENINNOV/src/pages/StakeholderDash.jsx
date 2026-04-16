import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TrendingUp, Search, Filter, Star, MessageSquare, ChevronRight, Eye, Award, Send } from 'lucide-react';

export default function StakeholderDash() {
  const { user, problems, teams, evaluations, expressInterest, interests, DOMAINS } = useApp();
  const navigate = useNavigate();
  const [domainFilter, setDomainFilter] = useState('All');
  const [minScore, setMinScore] = useState(0);
  const [showContactModal, setShowContactModal] = useState(null);
  const [contactMsg, setContactMsg] = useState('');

  // Evaluated teams with scores
  const evaluatedTeams = evaluations.map(ev => {
    const team = teams.find(t => t.id === ev.teamId);
    const problem = problems.find(p => p.id === ev.problemId);
    return { ...ev, team, problem };
  }).filter(ev => ev.team && ev.problem);

  const filtered = evaluatedTeams.filter(ev => {
    const matchDomain = domainFilter === 'All' || ev.problem.domain === domainFilter;
    const matchScore = ev.overall >= minScore;
    return matchDomain && matchScore;
  });

  const myInterests = interests.filter(i => i.stakeholderId === user?.id);

  const handleContact = (teamId, problemId) => {
    if (!contactMsg.trim()) return;
    expressInterest(teamId, problemId, contactMsg);
    setContactMsg('');
    setShowContactModal(null);
    alert('✅ Interest expressed! The team has been notified.');
  };

  return (
    <div className="main-content">
      <div className="dash-header">
        <div>
          <h1 className="page-title">Stakeholder Portal {user?.avatar}</h1>
          <p className="page-subtitle">Discover top projects, evaluate solutions, and invest in teams.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
            <Eye size={24} />
          </div>
          <div>
            <span className="stat-card-value">{evaluatedTeams.length}</span>
            <span className="stat-card-label">Projects Evaluated</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}>
            <Award size={24} />
          </div>
          <div>
            <span className="stat-card-value">{evaluatedTeams.filter(e => e.overall >= 80).length}</span>
            <span className="stat-card-label">Top Projects (80+)</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #f97316)' }}>
            <MessageSquare size={24} />
          </div>
          <div>
            <span className="stat-card-value">{myInterests.length}</span>
            <span className="stat-card-label">Interests Expressed</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar glass-panel" style={{ marginBottom: '24px' }}>
        <div className="filter-group">
          <Filter size={16} />
          <select value={domainFilter} onChange={e => setDomainFilter(e.target.value)}>
            <option value="All">All Domains</option>
            {DOMAINS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <Star size={16} />
          <label>Min Score: {minScore}</label>
          <input type="range" min="0" max="100" value={minScore} onChange={e => setMinScore(Number(e.target.value))} />
        </div>
      </div>

      {/* Projects */}
      <div className="glass-card">
        <h3 className="card-section-title"><TrendingUp size={20} /> Top Projects</h3>
        {filtered.length === 0 ? (
          <div className="empty-mini"><p>No projects match your filters.</p></div>
        ) : (
          <div className="project-list">
            {filtered.sort((a, b) => b.overall - a.overall).map(ev => {
              const alreadyInterested = myInterests.some(i => i.teamId === ev.teamId);
              return (
                <div key={ev.id} className="project-card glass-card">
                  <div className="project-card-header">
                    <div>
                      <h4>{ev.problem.title}</h4>
                      <span className="team-problem-name">Team: {ev.team.teamName} · {ev.problem.org}</span>
                    </div>
                    <div className="project-score">
                      <span className="score-circle">{ev.overall}</span>
                    </div>
                  </div>
                  <div className="project-card-badges">
                    <span className={`badge badge-${ev.problem.domain?.toLowerCase().replace(/\s/g, '')}`}>{ev.problem.domain}</span>
                    {ev.overall >= 85 && <span className="badge badge-gold">⭐ Top Rated</span>}
                  </div>
                  <div className="eval-scores-inline">
                    {Object.entries(ev.scores).map(([key, val]) => (
                      <div key={key} className="eval-inline-item">
                        <span className="eval-inline-label">{key}</span>
                        <div className="eval-inline-bar"><div className="eval-inline-fill" style={{ width: `${val}%` }} /></div>
                        <span className="eval-inline-val">{val}</span>
                      </div>
                    ))}
                  </div>
                  {ev.aiSummary && <p className="project-summary">{ev.aiSummary}</p>}
                  <div className="project-card-actions">
                    <button className="btn btn-glass btn-sm" onClick={() => navigate(`/problem/${ev.problemId}`)}>
                      <Eye size={14} /> View Details
                    </button>
                    {alreadyInterested ? (
                      <span className="interested-badge">✅ Interest Expressed</span>
                    ) : (
                      <button className="btn btn-primary btn-sm" onClick={() => setShowContactModal(ev)}>
                        <Send size={14} /> Express Interest
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="modal-overlay" onClick={() => setShowContactModal(null)}>
          <div className="modal glass-panel" onClick={e => e.stopPropagation()}>
            <h3>Express Interest</h3>
            <p style={{ color: 'var(--color-text-light)', marginBottom: '16px' }}>
              Send a message to team <strong>{showContactModal.team.teamName}</strong> about <strong>{showContactModal.problem.title}</strong>
            </p>
            <textarea
              value={contactMsg}
              onChange={e => setContactMsg(e.target.value)}
              placeholder="Tell the team why you're interested and how you'd like to help..."
              rows={4}
              className="modal-textarea"
            />
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button className="btn btn-primary" onClick={() => handleContact(showContactModal.teamId, showContactModal.problemId)}>
                <Send size={16} /> Send
              </button>
              <button className="btn btn-glass" onClick={() => setShowContactModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
