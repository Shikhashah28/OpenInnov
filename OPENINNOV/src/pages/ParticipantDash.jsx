import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Award, Users, Briefcase, TrendingUp, Star, ChevronRight, Zap, Target } from 'lucide-react';

export default function ParticipantDash() {
  const { user, userTeams, problems, evaluations, notifications } = useApp();
  const navigate = useNavigate();

  const totalCredits = user?.credits || 0;
  const activeTeams = userTeams.length;
  const completedTasks = userTeams.reduce((sum, t) => sum + t.tasks.filter(tk => tk.status === 'done').length, 0);
  const totalTasks = userTeams.reduce((sum, t) => sum + t.tasks.length, 0);

  // Get evaluations for user's teams
  const myEvals = evaluations.filter(e => userTeams.some(t => t.id === e.teamId));
  const avgScore = myEvals.length > 0
    ? Math.floor(myEvals.reduce((s, e) => s + e.overall, 0) / myEvals.length)
    : 0;

  return (
    <div className="main-content">
      <div className="dash-header">
        <div>
          <h1 className="page-title">Welcome back, {user?.name} {user?.avatar}</h1>
          <p className="page-subtitle">Track your contributions, teams, and InnovCredits.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
            <Award size={24} />
          </div>
          <div>
            <span className="stat-card-value">{totalCredits}</span>
            <span className="stat-card-label">InnovCredits</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #f43f5e, #ec4899)' }}>
            <Users size={24} />
          </div>
          <div>
            <span className="stat-card-value">{activeTeams}</span>
            <span className="stat-card-label">Active Teams</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}>
            <Target size={24} />
          </div>
          <div>
            <span className="stat-card-value">{completedTasks}/{totalTasks}</span>
            <span className="stat-card-label">Tasks Done</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #f97316)' }}>
            <Star size={24} />
          </div>
          <div>
            <span className="stat-card-value">{avgScore || '—'}</span>
            <span className="stat-card-label">Avg Score</span>
          </div>
        </div>
      </div>

      <div className="dash-grid">
        {/* Active Teams */}
        <div className="glass-card">
          <h3 className="card-section-title"><Users size={20} /> Your Teams</h3>
          {userTeams.length === 0 ? (
            <div className="empty-mini">
              <p>No active teams yet.</p>
              <button className="btn btn-primary btn-sm" onClick={() => navigate('/explore')}>Explore Problems</button>
            </div>
          ) : (
            <div className="team-list">
              {userTeams.map(t => {
                const problem = problems.find(p => p.id === t.problemId);
                return (
                  <div key={t.id} className="team-row" onClick={() => navigate(`/workspace/${t.id}`)}>
                    <div>
                      <strong>{t.teamName}</strong>
                      <span className="team-problem-name">{problem?.title}</span>
                    </div>
                    <div className="team-avatars">
                      {t.members.map(m => <span key={m.id} className="mini-avatar" title={m.name}>{m.avatar}</span>)}
                    </div>
                    <ChevronRight size={16} className="row-chevron" />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Notifications */}
        <div className="glass-card">
          <h3 className="card-section-title"><Zap size={20} /> Recent Activity</h3>
          {notifications.length === 0 ? (
            <p className="empty-mini">No activity yet.</p>
          ) : (
            <div className="activity-list">
              {notifications.slice(0, 6).map(n => (
                <div key={n.id} className={`activity-item ${n.read ? '' : 'activity-unread'}`}>
                  <span className={`notif-dot notif-dot-${n.type}`} />
                  <div>
                    <p>{n.message}</p>
                    <span className="activity-time">{n.time}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Contribution breakdown */}
        {userTeams.length > 0 && (
          <div className="glass-card" style={{ gridColumn: '1 / -1' }}>
            <h3 className="card-section-title"><TrendingUp size={20} /> Contribution Breakdown</h3>
            <div className="contrib-grid">
              {userTeams.map(t => {
                const contrib = t.contributions?.[user.name];
                if (!contrib) return null;
                return (
                  <div key={t.id} className="contrib-card">
                    <h4>{t.teamName}</h4>
                    <div className="contrib-stats">
                      <div><span className="contrib-num">{contrib.commits}</span> commits</div>
                      <div><span className="contrib-num">{contrib.tasks}</span> tasks</div>
                      <div><span className="contrib-num">{contrib.score}</span> score</div>
                    </div>
                    <div className="contrib-bar">
                      <div className="contrib-fill" style={{ width: `${contrib.score}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
