import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft, GitCommit, MessageSquare, ListChecks, Users, Plus,
  Send, CheckCircle2, Circle, Clock, AlertCircle, ExternalLink, TrendingUp, Cpu
} from 'lucide-react';

export default function Workspace() {
  const { id } = useParams();
  const { teams, problems, user, addTask, updateTaskStatus, sendMessage, evaluateTeam, evaluations } = useApp();
  const navigate = useNavigate();
  const team = teams.find(t => t.id === id);
  const [activeTab, setActiveTab] = useState('tasks');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('medium');
  const [messageText, setMessageText] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);

  if (!team) return (
    <div className="main-content"><div className="empty-state"><p>Team not found.</p></div></div>
  );

  const problem = problems.find(p => p.id === team.problemId);
  const teamEvals = evaluations.filter(e => e.teamId === team.id);

  const todoTasks = team.tasks.filter(t => t.status === 'todo');
  const inProgressTasks = team.tasks.filter(t => t.status === 'in-progress');
  const doneTasks = team.tasks.filter(t => t.status === 'done');

  const handleAddTask = (e) => {
    e.preventDefault();
    addTask(team.id, {
      title: newTaskTitle,
      assignee: newTaskAssignee || team.members[0]?.name || 'Unassigned',
      priority: newTaskPriority,
    });
    setNewTaskTitle('');
    setNewTaskAssignee('');
    setShowAddTask(false);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    sendMessage(team.id, messageText);
    setMessageText('');
  };

  const handleEvaluate = () => {
    const result = evaluateTeam(team.id, team.problemId);
    alert(`✅ Evaluation complete! Overall score: ${result.overall}`);
  };

  const statusIcon = (status) => {
    switch (status) {
      case 'done': return <CheckCircle2 size={16} color="#10b981" />;
      case 'in-progress': return <Clock size={16} color="#f59e0b" />;
      default: return <Circle size={16} color="#94a3b8" />;
    }
  };

  const priorityClass = (p) => {
    switch (p) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      default: return 'priority-low';
    }
  };

  const tabs = [
    { id: 'tasks', label: 'Task Board', icon: <ListChecks size={16} /> },
    { id: 'chat', label: 'Team Chat', icon: <MessageSquare size={16} /> },
    { id: 'commits', label: 'Commits', icon: <GitCommit size={16} /> },
    { id: 'tracking', label: 'Tracking', icon: <TrendingUp size={16} /> },
  ];

  return (
    <div className="main-content">
      <button className="btn-back" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back
      </button>

      {/* Workspace header */}
      <div className="workspace-header glass-card">
        <div className="workspace-header-info">
          <h1 className="workspace-title">{team.teamName}</h1>
          <p className="workspace-problem">{problem?.title}</p>
          <div className="workspace-meta">
            <span><Users size={14} /> {team.members.length} members</span>
            {team.repoUrl && (
              <a href={team.repoUrl} target="_blank" rel="noopener noreferrer" className="repo-link">
                <ExternalLink size={14} /> Repository
              </a>
            )}
          </div>
        </div>
        <div className="workspace-members">
          {team.members.map(m => (
            <div key={m.id} className="workspace-member">
              <span className="member-avatar">{m.avatar}</span>
              <div>
                <strong>{m.name}</strong>
                <span className="member-role">{m.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="workspace-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`workspace-tab ${activeTab === tab.id ? 'tab-active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
        {(user?.role === 'admin' || user?.role === 'organization') && teamEvals.length === 0 && (
          <button className="btn btn-accent btn-sm" style={{ marginLeft: 'auto' }} onClick={handleEvaluate}>
            <Cpu size={14} /> Run AI Evaluation
          </button>
        )}
      </div>

      {/* Tab content */}
      <div className="workspace-content">
        {/* ── TASK BOARD ── */}
        {activeTab === 'tasks' && (
          <div className="task-board">
            <div className="task-column">
              <div className="task-column-header">
                <Circle size={16} color="#94a3b8" />
                <h4>To Do ({todoTasks.length})</h4>
                <button className="btn-icon-sm" onClick={() => setShowAddTask(!showAddTask)}>
                  <Plus size={16} />
                </button>
              </div>
              {showAddTask && (
                <form className="add-task-form glass-card" onSubmit={handleAddTask}>
                  <input type="text" placeholder="Task title..." value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)} required />
                  <select value={newTaskAssignee} onChange={e => setNewTaskAssignee(e.target.value)}>
                    <option value="">Assign to...</option>
                    {team.members.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
                  </select>
                  <select value={newTaskPriority} onChange={e => setNewTaskPriority(e.target.value)}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                  <button type="submit" className="btn btn-primary btn-sm">Add</button>
                </form>
              )}
              {todoTasks.map(task => (
                <div key={task.id} className="task-card glass-card">
                  <div className="task-card-header">
                    {statusIcon(task.status)}
                    <span className={`priority-dot ${priorityClass(task.priority)}`} />
                  </div>
                  <p className="task-title">{task.title}</p>
                  <span className="task-assignee">{task.assignee}</span>
                  <div className="task-actions">
                    <button className="btn-tiny" onClick={() => updateTaskStatus(team.id, task.id, 'in-progress')}>Start →</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="task-column">
              <div className="task-column-header">
                <Clock size={16} color="#f59e0b" />
                <h4>In Progress ({inProgressTasks.length})</h4>
              </div>
              {inProgressTasks.map(task => (
                <div key={task.id} className="task-card glass-card task-card-active">
                  <div className="task-card-header">
                    {statusIcon(task.status)}
                    <span className={`priority-dot ${priorityClass(task.priority)}`} />
                  </div>
                  <p className="task-title">{task.title}</p>
                  <span className="task-assignee">{task.assignee}</span>
                  <div className="task-actions">
                    <button className="btn-tiny" onClick={() => updateTaskStatus(team.id, task.id, 'todo')}>← Back</button>
                    <button className="btn-tiny btn-tiny-done" onClick={() => updateTaskStatus(team.id, task.id, 'done')}>Done ✓</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="task-column">
              <div className="task-column-header">
                <CheckCircle2 size={16} color="#10b981" />
                <h4>Done ({doneTasks.length})</h4>
              </div>
              {doneTasks.map(task => (
                <div key={task.id} className="task-card glass-card task-card-done">
                  <div className="task-card-header">
                    {statusIcon(task.status)}
                    <span className={`priority-dot ${priorityClass(task.priority)}`} />
                  </div>
                  <p className="task-title">{task.title}</p>
                  <span className="task-assignee">{task.assignee}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CHAT ── */}
        {activeTab === 'chat' && (
          <div className="chat-container glass-card">
            <div className="chat-messages">
              {team.messages.length === 0 && <p className="empty-mini">No messages yet. Start the conversation!</p>}
              {team.messages.map(msg => (
                <div key={msg.id} className={`chat-msg ${msg.user === user?.name ? 'chat-msg-own' : ''}`}>
                  <span className="chat-avatar">{msg.avatar}</span>
                  <div className="chat-bubble">
                    <span className="chat-author">{msg.user}</span>
                    <p>{msg.text}</p>
                    <span className="chat-time">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>
            {user && (
              <form className="chat-input" onSubmit={handleSendMessage}>
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={messageText}
                  onChange={e => setMessageText(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm"><Send size={16} /></button>
              </form>
            )}
          </div>
        )}

        {/* ── COMMITS ── */}
        {activeTab === 'commits' && (
          <div className="glass-card">
            <h3 className="card-section-title"><GitCommit size={20} /> Commit History</h3>
            {team.commits.length === 0 ? (
              <div className="empty-mini"><p>No commits yet.</p></div>
            ) : (
              <div className="commit-list">
                {team.commits.map((c, i) => (
                  <div key={i} className="commit-item">
                    <div className="commit-line">
                      <div className="commit-dot" />
                      {i < team.commits.length - 1 && <div className="commit-connector" />}
                    </div>
                    <div className="commit-info">
                      <code className="commit-hash">{c.hash}</code>
                      <p className="commit-message">{c.message}</p>
                      <span className="commit-author">{c.author} · {c.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── TRACKING ── */}
        {activeTab === 'tracking' && (
          <div className="glass-card">
            <h3 className="card-section-title"><TrendingUp size={20} /> Contribution Scores</h3>
            {Object.keys(team.contributions).length === 0 ? (
              <div className="empty-mini"><p>Contribution data will appear as team members work.</p></div>
            ) : (
              <div className="tracking-grid">
                {Object.entries(team.contributions).map(([name, data]) => {
                  const member = team.members.find(m => m.name === name);
                  return (
                    <div key={name} className="tracking-card">
                      <div className="tracking-header">
                        <span className="member-avatar">{member?.avatar || '👤'}</span>
                        <strong>{name}</strong>
                      </div>
                      <div className="tracking-stats">
                        <div className="tracking-stat">
                          <span className="tracking-num">{data.commits}</span>
                          <span>Commits</span>
                        </div>
                        <div className="tracking-stat">
                          <span className="tracking-num">{data.tasks}</span>
                          <span>Tasks</span>
                        </div>
                        <div className="tracking-stat">
                          <span className="tracking-num">{data.score}</span>
                          <span>Score</span>
                        </div>
                      </div>
                      <div className="contrib-bar">
                        <div className="contrib-fill" style={{ width: `${data.score}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Evaluation results */}
            {teamEvals.length > 0 && (
              <div style={{ marginTop: '24px' }}>
                <h3 className="card-section-title"><Cpu size={20} /> Evaluation Results</h3>
                {teamEvals.map(ev => (
                  <div key={ev.id} className="eval-card">
                    <div className="eval-scores">
                      {Object.entries(ev.scores).map(([key, val]) => (
                        <div key={key} className="eval-score-item">
                          <span className="eval-score-label">{key}</span>
                          <div className="eval-score-bar"><div className="eval-score-fill" style={{ width: `${val}%` }} /></div>
                          <span className="eval-score-value">{val}</span>
                        </div>
                      ))}
                    </div>
                    <div className="eval-overall">
                      <span className="eval-overall-score">{ev.overall}</span>
                      <span>Overall</span>
                    </div>
                    {ev.aiSummary && <p className="eval-summary">🤖 {ev.aiSummary}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
