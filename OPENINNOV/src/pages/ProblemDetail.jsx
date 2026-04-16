import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Zap, Users, Clock, CheckCircle2, Cpu, ListChecks, Target, ChevronRight } from 'lucide-react';

export default function ProblemDetail() {
  const { id } = useParams();
  const { problems, teams, user, joinProblem, evaluations } = useApp();
  const navigate = useNavigate();
  const problem = problems.find(p => p.id === id);

  if (!problem) return (
    <div className="main-content"><div className="empty-state"><p>Problem not found.</p></div></div>
  );

  const problemTeams = teams.filter(t => t.problemId === id);
  const problemEvals = evaluations.filter(e => e.problemId === id);
  const alreadyJoined = user && teams.some(t => t.problemId === id && t.members.some(m => m.id === user.id));

  const handleJoin = () => {
    if (!user) return navigate('/login');
    if (user.role !== 'user') return alert('Only participants can join challenges.');
    if (alreadyJoined) return alert('You have already joined this challenge!');
    joinProblem(id);
    alert('🎉 You have joined this challenge!');
  };

  return (
    <div className="main-content">
      <button className="btn-back" onClick={() => navigate('/explore')}>
        <ArrowLeft size={18} /> Back to Explore
      </button>

      <div className="detail-layout">
        {/* Main content */}
        <div className="detail-main">
          <div className="glass-card">
            <div className="detail-header">
              <div>
                <span className={`badge badge-${problem.domain?.toLowerCase().replace(/\s/g, '')}`}>{problem.domain}</span>
                <span className="badge badge-active" style={{ marginLeft: '8px' }}>{problem.status}</span>
              </div>
              <div className="detail-meta">
                <span><Users size={14} /> {problem.members} joined</span>
                <span><Clock size={14} /> Posted {problem.createdAt}</span>
              </div>
            </div>
            <h1 className="detail-title">{problem.title}</h1>
            <p className="detail-org">by <strong>{problem.org}</strong></p>
            <p className="detail-description">{problem.description}</p>

            {problem.expectedOutcome && (
              <div className="detail-outcome">
                <Target size={18} />
                <div>
                  <strong>Expected Outcome</strong>
                  <p>{problem.expectedOutcome}</p>
                </div>
              </div>
            )}

            {user?.role === 'user' && !alreadyJoined && (
              <button className="btn btn-primary btn-lg" style={{ marginTop: '24px' }} onClick={handleJoin}>
                Join This Challenge <ChevronRight size={18} />
              </button>
            )}
            {alreadyJoined && (
              <div className="joined-badge">
                <CheckCircle2 size={18} /> You have joined this challenge
              </div>
            )}
          </div>

          {/* Teams */}
          {problemTeams.length > 0 && (
            <div className="glass-card" style={{ marginTop: '24px' }}>
              <h3 className="card-section-title"><Users size={20} /> Teams ({problemTeams.length})</h3>
              <div className="team-list">
                {problemTeams.map(t => (
                  <div key={t.id} className="team-row" onClick={() => navigate(`/workspace/${t.id}`)}>
                    <div>
                      <strong>{t.teamName}</strong>
                      <span className="team-member-count">{t.members.length} members</span>
                    </div>
                    <div className="team-avatars">
                      {t.members.map(m => <span key={m.id} className="mini-avatar" title={m.name}>{m.avatar}</span>)}
                    </div>
                    <ChevronRight size={16} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Evaluations */}
          {problemEvals.length > 0 && (
            <div className="glass-card" style={{ marginTop: '24px' }}>
              <h3 className="card-section-title"><Cpu size={20} /> Evaluation Results</h3>
              {problemEvals.map(ev => (
                <div key={ev.id} className="eval-card">
                  <div className="eval-scores">
                    {Object.entries(ev.scores).map(([key, val]) => (
                      <div key={key} className="eval-score-item">
                        <div className="eval-score-bar">
                          <div className="eval-score-fill" style={{ width: `${val}%` }} />
                        </div>
                        <span className="eval-score-label">{key}</span>
                        <span className="eval-score-value">{val}</span>
                      </div>
                    ))}
                  </div>
                  <div className="eval-overall">
                    <span className="eval-overall-score">{ev.overall}</span>
                    <span>Overall</span>
                  </div>
                  {ev.aiSummary && <p className="eval-summary"><Zap size={14} /> {ev.aiSummary}</p>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AI Breakdown sidebar */}
        <div className="detail-sidebar">
          {problem.aiBreakdown && (
            <div className="glass-card ai-breakdown-card">
              <h3 className="card-section-title"><Zap size={20} /> AI Problem Breakdown</h3>

              <div className="ai-section">
                <h4><ListChecks size={16} /> Tasks</h4>
                <ul className="ai-task-list">
                  {problem.aiBreakdown.tasks.map((task, i) => (
                    <li key={i}><CheckCircle2 size={14} /> {task}</li>
                  ))}
                </ul>
              </div>

              <div className="ai-section">
                <h4><Cpu size={16} /> Required Skills</h4>
                <div className="skill-tags">
                  {problem.aiBreakdown.skills.map((skill, i) => (
                    <span key={i} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="ai-section">
                <h4><Target size={16} /> Suggested Approach</h4>
                <p className="ai-approach">{problem.aiBreakdown.approach}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
