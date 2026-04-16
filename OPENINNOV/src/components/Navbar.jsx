import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Bell, BellDot, Zap, Menu, X, LogOut, LayoutDashboard, Compass, Archive, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const { user, logout, unreadCount, notifications, markNotificationRead, markAllRead } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const roleLabel = {
    user: 'Participant',
    organization: 'Organization',
    stakeholder: 'Stakeholder',
    admin: 'Admin',
  };

  return (
    <header className="header">
      <Link to="/" className="logo">
        <Zap size={24} /> OpenInnov
      </Link>

      <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)}>
        {mobileMenu ? <X size={24} /> : <Menu size={24} />}
      </button>

      <nav className={`nav-links ${mobileMenu ? 'nav-open' : ''}`}>
        <Link to="/explore" className="nav-link" onClick={() => setMobileMenu(false)}>
          <Compass size={16} /> Explore
        </Link>
        <Link to="/archive" className="nav-link" onClick={() => setMobileMenu(false)}>
          <Archive size={16} /> Archive
        </Link>

        {user ? (
          <>
            <Link to="/dashboard" className="nav-link" onClick={() => setMobileMenu(false)}>
              <LayoutDashboard size={16} /> Dashboard
            </Link>

            {/* Notification bell */}
            <div className="notif-wrapper">
              <button className="notif-btn" onClick={() => setShowNotifs(!showNotifs)}>
                {unreadCount > 0 ? <BellDot size={20} /> : <Bell size={20} />}
                {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
              </button>

              {showNotifs && (
                <div className="notif-dropdown glass-panel">
                  <div className="notif-header">
                    <strong>Notifications</strong>
                    {unreadCount > 0 && (
                      <button className="notif-mark-all" onClick={markAllRead}>Mark all read</button>
                    )}
                  </div>
                  <div className="notif-list">
                    {notifications.length === 0 && <p className="notif-empty">No notifications yet</p>}
                    {notifications.slice(0, 8).map(n => (
                      <div
                        key={n.id}
                        className={`notif-item ${n.read ? '' : 'notif-unread'}`}
                        onClick={() => markNotificationRead(n.id)}
                      >
                        <span className={`notif-dot notif-dot-${n.type}`} />
                        <div>
                          <p className="notif-msg">{n.message}</p>
                          <span className="notif-time">{n.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="user-pill">
              <span className="user-avatar">{user.avatar}</span>
              <span className="user-name">{user.name}</span>
              <span className="role-badge">{roleLabel[user.role]}</span>
              <button className="btn-icon" onClick={logout} title="Sign Out">
                <LogOut size={16} />
              </button>
            </div>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary btn-sm" onClick={() => setMobileMenu(false)}>
            Sign In
          </Link>
        )}
      </nav>
    </header>
  );
}
