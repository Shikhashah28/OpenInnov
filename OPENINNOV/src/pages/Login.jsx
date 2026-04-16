import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShieldCheck, User, Briefcase, Target, Crown } from 'lucide-react';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();

  const handleLogin = (roleKey) => {
    login(roleKey);
    navigate('/dashboard');
  };

  const roles = [
    { key: 'participant', icon: <User size={28} />, label: 'Participant', desc: 'Solve real-world problems, join teams, earn InnovCredits', color: 'var(--color-primary)' },
    { key: 'organization', icon: <Briefcase size={28} />, label: 'Organization', desc: 'Post challenges, track teams, monitor progress', color: 'var(--color-accent)' },
    { key: 'stakeholder', icon: <Target size={28} />, label: 'Stakeholder', desc: 'Discover projects, evaluate solutions, invest in teams', color: '#10b981' },
    { key: 'admin', icon: <Crown size={28} />, label: 'Admin', desc: 'Manage platform, approve organizations, oversee operations', color: '#f59e0b' },
  ];

  return (
    <div className="main-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
      <div className="login-container">
        <div className="login-header">
          <ShieldCheck size={48} color="var(--color-primary)" />
          <h2>Sign in to OpenInnov</h2>
          <p>Select your role to explore the platform</p>
        </div>
        <div className="login-roles">
          {roles.map(r => (
            <button key={r.key} className="login-role-card glass-card" onClick={() => handleLogin(r.key)}>
              <div className="login-role-icon" style={{ color: r.color }}>{r.icon}</div>
              <div className="login-role-info">
                <strong>{r.label}</strong>
                <span>{r.desc}</span>
              </div>
            </button>
          ))}
        </div>
        <p className="login-footer">
          New organization? <a href="/signup-org" onClick={(e) => { e.preventDefault(); navigate('/signup-org'); }}>Register here</a>
        </p>
      </div>
    </div>
  );
}
