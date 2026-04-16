import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Building2, Globe, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function SignupOrg() {
  const { signupOrg } = useApp();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', type: 'NGO', website: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    signupOrg(form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="main-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <div className="glass-card" style={{ textAlign: 'center', maxWidth: '500px', padding: '48px' }}>
          <CheckCircle2 size={64} color="#10b981" style={{ marginBottom: '16px' }} />
          <h2>Application Submitted!</h2>
          <p style={{ color: 'var(--color-text-light)', margin: '16px 0 24px' }}>
            Your organization is pending admin approval. You'll be notified once approved.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>Go to Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
      <div className="glass-card signup-form-card">
        <button className="btn-back" onClick={() => navigate('/login')}>
          <ArrowLeft size={18} /> Back to Login
        </button>
        <h2 style={{ margin: '16px 0 8px' }}>Register Your Organization</h2>
        <p style={{ color: 'var(--color-text-light)', marginBottom: '24px' }}>Post problems and connect with global innovators.</p>

        <form onSubmit={handleSubmit} className="signup-form">
          <div className="form-group">
            <label><Building2 size={16} /> Organization Name</label>
            <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. GreenTech NGO" required />
          </div>
          <div className="form-group">
            <label><Mail size={16} /> Email</label>
            <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="info@organization.com" required />
          </div>
          <div className="form-group">
            <label>Organization Type</label>
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
              <option value="NGO">NGO</option>
              <option value="Startup">Startup</option>
              <option value="Company">Company</option>
              <option value="Government">Government</option>
              <option value="Academic">Academic</option>
            </select>
          </div>
          <div className="form-group">
            <label><Globe size={16} /> Website</label>
            <input type="url" value={form.website} onChange={e => setForm({...form, website: e.target.value})} placeholder="https://your-website.com" />
          </div>
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '8px' }}>
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}
