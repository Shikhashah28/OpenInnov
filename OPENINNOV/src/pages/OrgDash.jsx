import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Plus, Briefcase, Users, TrendingUp, ChevronRight, Eye, Zap } from 'lucide-react';

export default function OrgDash() {
  const { user, orgProblems, teams, postProblem, DOMAINS } = useApp();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', domain: 'Environment', expectedOutcome: '' });

  const totalTeams = teams.filter(t => orgProblems.some(p => p.id === t.problemId)).length;
  const totalMembers = teams.filter(t => orgProblems.some(p => p.id === t.problemId))
    .reduce((sum, t) => sum + t.members.length, 0);

  const handlePost = (e) => {
    e.preventDefault();
    postProblem(form);
    setForm({ title: '', description: '', domain: 'Environment', expectedOutcome: '' });
    setShowForm(false);
    alert('✅ Problem posted successfully! AI Breakdown has been generated.');
  };

  return (
    <div className="main-content">
      <div className="dash-header">
        <div>
          <h1 className="page-title">{user?.name} Dashboard {user?.avatar}</h1>
          <p className="page-subtitle">Post problems, track teams, and monitor progress.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={18} /> Post Problem
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
            <Briefcase size={24} />
          </div>
          <div>
            <span className="stat-card-value">{orgProblems.length}</span>
            <span className="stat-card-label">Problems Posted</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #f43f5e, #ec4899)' }}>
            <Users size={24} />
          </div>
          <div>
            <span className="stat-card-value">{totalTeams}</span>
            <span className="stat-card-label">Teams Formed</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}>
            <TrendingUp size={24} />
          </div>
          <div>
            <span className="stat-card-value">{totalMembers}</span>
            <span className="stat-card-label">Total Participants</span>
          </div>
        </div>
      </div>

      {/* Post problem form */}
      {showForm && (
        <div className="glass-card" style={{ marginBottom: '24px' }}>
          <h3 className="card-section-title"><Zap size={20} /> Post a New Problem</h3>
          <form onSubmit={handlePost} className="signup-form">
            <div className="form-group">
              <label>Problem Title</label>
              <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. AI for Water Quality Monitoring" required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Describe the problem in detail..." rows={4} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Domain</label>
                <select value={form.domain} onChange={e => setForm({...form, domain: e.target.value})}>
                  {DOMAINS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Expected Outcome</label>
                <input type="text" value={form.expectedOutcome} onChange={e => setForm({...form, expectedOutcome: e.target.value})} placeholder="e.g. Working prototype with 90% accuracy" />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="submit" className="btn btn-primary">Post via AI <Zap size={16} /></button>
              <button type="button" className="btn btn-glass" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Problems list */}
      <div className="glass-card">
        <h3 className="card-section-title"><Briefcase size={20} /> Your Problems</h3>
        {orgProblems.length === 0 ? (
          <div className="empty-mini"><p>No problems posted yet. Click "Post Problem" to get started!</p></div>
        ) : (
          <div className="problems-table">
            <div className="table-header">
              <span>Problem</span>
              <span>Domain</span>
              <span>Members</span>
              <span>Status</span>
              <span></span>
            </div>
            {orgProblems.map(p => {
              const pTeams = teams.filter(t => t.problemId === p.id);
              return (
                <div key={p.id} className="table-row" onClick={() => navigate(`/problem/${p.id}`)}>
                  <span className="table-title">{p.title}</span>
                  <span><span className={`badge badge-${p.domain?.toLowerCase().replace(/\s/g, '')}`}>{p.domain}</span></span>
                  <span>{p.members} joined · {pTeams.length} teams</span>
                  <span><span className="badge badge-active">{p.status}</span></span>
                  <span><Eye size={16} className="row-chevron" /></span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Track teams */}
      {orgProblems.length > 0 && (
        <div className="glass-card" style={{ marginTop: '24px' }}>
          <h3 className="card-section-title"><Users size={20} /> Team Progress</h3>
          <div className="team-list">
            {teams.filter(t => orgProblems.some(p => p.id === t.problemId)).map(t => {
              const problem = orgProblems.find(p => p.id === t.problemId);
              const doneTasks = t.tasks.filter(tk => tk.status === 'done').length;
              const totalTasks = t.tasks.length;
              const progress = totalTasks > 0 ? Math.floor((doneTasks / totalTasks) * 100) : 0;
              return (
                <div key={t.id} className="team-row" onClick={() => navigate(`/workspace/${t.id}`)}>
                  <div>
                    <strong>{t.teamName}</strong>
                    <span className="team-problem-name">{problem?.title}</span>
                  </div>
                  <div className="team-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <span className="progress-label">{progress}%</span>
                  </div>
                  <div className="team-avatars">
                    {t.members.map(m => <span key={m.id} className="mini-avatar" title={m.name}>{m.avatar}</span>)}
                  </div>
                  <ChevronRight size={16} className="row-chevron" />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
