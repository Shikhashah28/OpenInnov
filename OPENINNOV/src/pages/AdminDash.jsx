import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, CheckCircle2, XCircle, Building2, Globe, Mail, Users, Briefcase, AlertTriangle } from 'lucide-react';

export default function AdminDash() {
  const { user, pendingOrgs, allOrgs, approveOrg, rejectOrg, problems, teams, evaluations } = useApp();

  return (
    <div className="main-content">
      <div className="dash-header">
        <div>
          <h1 className="page-title">Admin Dashboard {user?.avatar}</h1>
          <p className="page-subtitle">Manage organizations, monitor platform health, and oversee operations.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #f97316)' }}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <span className="stat-card-value">{pendingOrgs.length}</span>
            <span className="stat-card-label">Pending Approvals</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #10b981, #14b8a6)' }}>
            <Building2 size={24} />
          </div>
          <div>
            <span className="stat-card-value">{allOrgs.filter(o => o.status === 'approved').length}</span>
            <span className="stat-card-label">Active Organizations</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
            <Briefcase size={24} />
          </div>
          <div>
            <span className="stat-card-value">{problems.length}</span>
            <span className="stat-card-label">Total Problems</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-card-icon" style={{ background: 'linear-gradient(135deg, #f43f5e, #ec4899)' }}>
            <Users size={24} />
          </div>
          <div>
            <span className="stat-card-value">{teams.length}</span>
            <span className="stat-card-label">Total Teams</span>
          </div>
        </div>
      </div>

      {/* Pending Approvals */}
      <div className="glass-card" style={{ marginBottom: '24px' }}>
        <h3 className="card-section-title"><AlertTriangle size={20} /> Pending Organization Approvals</h3>
        {pendingOrgs.length === 0 ? (
          <div className="empty-mini"><p>No pending approvals. All caught up! 🎉</p></div>
        ) : (
          <div className="approval-list">
            {pendingOrgs.map(org => (
              <div key={org.id} className="approval-card">
                <div className="approval-info">
                  <span className="approval-avatar">{org.avatar}</span>
                  <div>
                    <strong>{org.name}</strong>
                    <div className="approval-meta">
                      <span><Mail size={12} /> {org.email}</span>
                      <span><Building2 size={12} /> {org.type}</span>
                      {org.website && <span><Globe size={12} /> {org.website}</span>}
                    </div>
                  </div>
                </div>
                <div className="approval-actions">
                  <button className="btn btn-approve" onClick={() => approveOrg(org.id)}>
                    <CheckCircle2 size={16} /> Approve
                  </button>
                  <button className="btn btn-reject" onClick={() => rejectOrg(org.id)}>
                    <XCircle size={16} /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* All organizations */}
      <div className="glass-card">
        <h3 className="card-section-title"><Building2 size={20} /> All Organizations</h3>
        <div className="problems-table">
          <div className="table-header">
            <span>Organization</span>
            <span>Type</span>
            <span>Email</span>
            <span>Status</span>
          </div>
          {allOrgs.map(org => (
            <div key={org.id} className="table-row">
              <span className="table-title">{org.avatar} {org.name}</span>
              <span>{org.type}</span>
              <span>{org.email}</span>
              <span>
                <span className={`badge ${org.status === 'approved' ? 'badge-active' : org.status === 'pending' ? 'badge-pending' : 'badge-rejected'}`}>
                  {org.status}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
