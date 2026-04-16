import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Briefcase, Users, Target, Zap, Globe, Shield, TrendingUp, Award } from 'lucide-react';

export default function Home() {
  return (
    <div className="main-content">
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-badge">
          <Zap size={14} /> Open Innovation Platform
        </div>
        <h1 className="hero-title">Ripple Into<br />The Future</h1>
        <p className="hero-subtitle">
          Connect real-world problems with the right teams. Build solutions that don't just win hackathons — they change the world.
        </p>
        <div className="hero-actions">
          <Link to="/explore" className="btn btn-primary btn-lg">
            Start Exploring <ChevronRight size={18} />
          </Link>
          <Link to="/login" className="btn btn-glass btn-lg">
            Post a Problem
          </Link>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">150+</span>
            <span className="stat-label">Problems Solved</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">500+</span>
            <span className="stat-label">Participants</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">40+</span>
            <span className="stat-label">Organizations</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">25+</span>
            <span className="stat-label">Deployed Solutions</span>
          </div>
        </div>
      </section>

      {/* Role cards */}
      <section className="section">
        <h2 className="section-title">Built for Every Role</h2>
        <p className="section-subtitle">From ideation to real-world deployment, everyone has a place.</p>
        <div className="grid-3">
          <div className="glass-card role-card">
            <div className="card-icon card-icon-indigo"><Briefcase size={28} /></div>
            <h3>For Organizations</h3>
            <p>Post your pressing challenges, get AI-powered breakdowns, and watch global talent solve them with innovative approaches.</p>
            <Link to="/login" className="card-link">Get Started <ChevronRight size={16} /></Link>
          </div>
          <div className="glass-card role-card">
            <div className="card-icon card-icon-coral"><Users size={28} /></div>
            <h3>For Participants</h3>
            <p>Join real-world challenges, form balanced teams, build solutions, track contributions, and earn InnovCredits.</p>
            <Link to="/login" className="card-link">Join Now <ChevronRight size={16} /></Link>
          </div>
          <div className="glass-card role-card">
            <div className="card-icon card-icon-emerald"><Target size={28} /></div>
            <h3>For Stakeholders</h3>
            <p>Discover top-rated projects, evaluate solutions, connect with teams, and deploy innovations that matter.</p>
            <Link to="/login" className="card-link">Discover <ChevronRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">From problem to production in a seamless pipeline.</p>
        <div className="flow-timeline">
          {[
            { icon: <Shield size={22} />, title: 'Organization Signup', desc: 'Register & get approved by admin' },
            { icon: <Briefcase size={22} />, title: 'Post Problem', desc: 'Describe your real-world challenge' },
            { icon: <Zap size={22} />, title: 'AI Breakdown', desc: 'Auto-generate tasks, skills & approach' },
            { icon: <Users size={22} />, title: 'Team Formation', desc: 'Participants join & teams auto-balance' },
            { icon: <Globe size={22} />, title: 'Build & Track', desc: 'Workspace with task boards & live tracking' },
            { icon: <TrendingUp size={22} />, title: 'Evaluate', desc: 'AI + human scoring on 4 dimensions' },
            { icon: <Award size={22} />, title: 'Deploy', desc: 'Stakeholders fund & adopt top projects' },
          ].map((step, i) => (
            <div key={i} className="flow-step">
              <div className="flow-step-icon">{step.icon}</div>
              <div className="flow-step-content">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
              {i < 6 && <div className="flow-connector" />}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section glass-panel">
        <h2>Ready to Make an Impact?</h2>
        <p>Join the OpenInnov community and turn ideas into deployed solutions.</p>
        <div className="hero-actions">
          <Link to="/explore" className="btn btn-primary btn-lg">Explore Problems</Link>
          <Link to="/signup-org" className="btn btn-glass btn-lg">Register Organization</Link>
        </div>
      </section>
    </div>
  );
}
