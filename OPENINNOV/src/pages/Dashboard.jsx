import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ParticipantDash from './ParticipantDash';
import OrgDash from './OrgDash';
import StakeholderDash from './StakeholderDash';
import AdminDash from './AdminDash';

export default function Dashboard() {
  const { user } = useApp();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="main-content">
        <div className="empty-state">
          <h2>Please sign in</h2>
          <p>You need to be logged in to view your dashboard.</p>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>Sign In</button>
        </div>
      </div>
    );
  }

  switch (user.role) {
    case 'user': return <ParticipantDash />;
    case 'organization': return <OrgDash />;
    case 'stakeholder': return <StakeholderDash />;
    case 'admin': return <AdminDash />;
    default: return <ParticipantDash />;
  }
}
