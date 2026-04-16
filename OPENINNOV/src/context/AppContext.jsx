import React, { useState, createContext, useContext, useCallback } from 'react';
import {
  DEMO_USERS, INITIAL_PROBLEMS, INITIAL_TEAMS,
  INITIAL_EVALUATIONS, INITIAL_NOTIFICATIONS,
  INITIAL_INTERESTS, INITIAL_ARCHIVE, generateAIBreakdown, DOMAINS
} from '../data/mockData';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [problems, setProblems] = useState(INITIAL_PROBLEMS);
  const [teams, setTeams] = useState(INITIAL_TEAMS);
  const [evaluations, setEvaluations] = useState(INITIAL_EVALUATIONS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [interests, setInterests] = useState(INITIAL_INTERESTS);
  const [archive] = useState(INITIAL_ARCHIVE);
  const [pendingOrgs, setPendingOrgs] = useState([DEMO_USERS.pendingOrg]);
  const [allOrgs, setAllOrgs] = useState([DEMO_USERS.organization, DEMO_USERS.organization2, DEMO_USERS.pendingOrg]);

  // ── Auth ──
  const login = (roleKey) => {
    const u = DEMO_USERS[roleKey];
    if (u) setUser(u);
    return u;
  };

  const loginAs = (userData) => setUser(userData);

  const logout = () => setUser(null);

  const signupOrg = (orgData) => {
    const newOrg = {
      id: 'o' + Date.now(),
      ...orgData,
      role: 'organization',
      status: 'pending',
      avatar: '🏢',
    };
    setPendingOrgs(prev => [...prev, newOrg]);
    setAllOrgs(prev => [...prev, newOrg]);
    addNotification('admin', 'organization', `New organization "${orgData.name}" is awaiting approval.`);
    return newOrg;
  };

  // ── Admin: Approve / Reject Org ──
  const approveOrg = (orgId) => {
    setPendingOrgs(prev => prev.filter(o => o.id !== orgId));
    setAllOrgs(prev => prev.map(o => o.id === orgId ? { ...o, status: 'approved' } : o));
    addNotification(orgId, 'organization', 'Your organization has been approved! You can now post problems.');
  };

  const rejectOrg = (orgId) => {
    setPendingOrgs(prev => prev.filter(o => o.id !== orgId));
    setAllOrgs(prev => prev.map(o => o.id === orgId ? { ...o, status: 'rejected' } : o));
    addNotification(orgId, 'organization', 'Your organization application has been rejected.');
  };

  // ── Problems ──
  const postProblem = (problemData) => {
    const breakdown = generateAIBreakdown(problemData.title, problemData.domain);
    const newProblem = {
      id: 'p' + Date.now(),
      ...problemData,
      org: user?.name || 'Unknown',
      orgId: user?.id || '',
      status: 'Active',
      members: 0,
      createdAt: new Date().toISOString().split('T')[0],
      aiBreakdown: breakdown,
    };
    setProblems(prev => [...prev, newProblem]);
    // Notify all participants
    addNotification('all_users', 'problem', `New problem posted: "${problemData.title}" in ${problemData.domain}`);
    return newProblem;
  };

  // ── Team Formation ──
  const joinProblem = (problemId) => {
    if (!user) return false;

    // Check if already in a team for this problem
    const existing = teams.find(t => t.problemId === problemId && t.members.some(m => m.id === user.id));
    if (existing) return false;

    // Find or create a team
    let team = teams.find(t => t.problemId === problemId && t.members.length < 4);
    if (team) {
      setTeams(prev => prev.map(t =>
        t.id === team.id
          ? { ...t, members: [...t.members, { id: user.id, name: user.name, role: 'Member', avatar: user.avatar }] }
          : t
      ));
    } else {
      const teamNames = ['Innovators', 'Disruptors', 'Builders', 'Pioneers', 'Catalysts', 'Visionaries'];
      const newTeam = {
        id: 't' + Date.now(),
        problemId,
        teamName: teamNames[Math.floor(Math.random() * teamNames.length)] + '-' + Math.floor(Math.random() * 100),
        members: [{ id: user.id, name: user.name, role: 'Team Lead', avatar: user.avatar }],
        tasks: [],
        messages: [],
        commits: [],
        contributions: {},
        repoUrl: `https://github.com/openinnov/project-${Date.now()}`,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setTeams(prev => [...prev, newTeam]);
      team = newTeam;
    }

    // Update problem member count
    setProblems(prev => prev.map(p => p.id === problemId ? { ...p, members: p.members + 1 } : p));

    // Notifications
    addNotification(user.id, 'team', `You have been assigned to team ${team?.teamName || 'a new team'}!`);
    const problem = problems.find(p => p.id === problemId);
    if (problem) {
      addNotification(problem.orgId, 'team', `${user.name} joined a team for "${problem.title}"`);
    }
    return true;
  };

  // ── Workspace: Add task ──
  const addTask = (teamId, taskData) => {
    setTeams(prev => prev.map(t =>
      t.id === teamId
        ? { ...t, tasks: [...t.tasks, { id: 'tk' + Date.now(), ...taskData, status: 'todo' }] }
        : t
    ));
  };

  const updateTaskStatus = (teamId, taskId, newStatus) => {
    setTeams(prev => prev.map(t =>
      t.id === teamId
        ? { ...t, tasks: t.tasks.map(tk => tk.id === taskId ? { ...tk, status: newStatus } : tk) }
        : t
    ));
  };

  // ── Workspace: Messages ──
  const sendMessage = (teamId, text) => {
    if (!user) return;
    const msg = {
      id: 'm' + Date.now(),
      user: user.name,
      avatar: user.avatar,
      text,
      time: new Date().toLocaleString(),
    };
    setTeams(prev => prev.map(t =>
      t.id === teamId ? { ...t, messages: [...t.messages, msg] } : t
    ));
  };

  // ── Evaluation ──
  const evaluateTeam = (teamId, problemId) => {
    const scores = {
      feasibility: Math.floor(Math.random() * 25) + 70,
      innovation: Math.floor(Math.random() * 25) + 70,
      scalability: Math.floor(Math.random() * 25) + 65,
      impact: Math.floor(Math.random() * 25) + 72,
    };
    const overall = Math.floor((scores.feasibility + scores.innovation + scores.scalability + scores.impact) / 4);
    const evalData = {
      id: 'e' + Date.now(),
      teamId,
      problemId,
      scores,
      overall,
      aiSummary: 'Strong technical execution with innovative approach. The solution demonstrates high feasibility and significant positive impact. Consider improving scalability with cloud-native architecture.',
      humanReview: '',
      status: 'completed',
      evaluatedAt: new Date().toISOString().split('T')[0],
    };
    setEvaluations(prev => [...prev, evalData]);

    // Update user credits
    const team = teams.find(t => t.id === teamId);
    if (team) {
      team.members.forEach(m => {
        addNotification(m.id, 'evaluation', `Your team ${team.teamName} scored ${overall} in the evaluation!`);
      });
    }

    return evalData;
  };

  // ── Stakeholder Interest ──
  const expressInterest = (teamId, problemId, message) => {
    if (!user) return;
    const interest = {
      id: 'i' + Date.now(),
      stakeholderId: user.id,
      stakeholderName: user.name,
      teamId,
      problemId,
      message,
      status: 'active',
      date: new Date().toISOString().split('T')[0],
    };
    setInterests(prev => [...prev, interest]);

    const team = teams.find(t => t.id === teamId);
    if (team) {
      team.members.forEach(m => {
        addNotification(m.id, 'stakeholder', `${user.name} is interested in your project!`);
      });
    }
    return interest;
  };

  // ── Notifications ──
  const addNotification = useCallback((forUserId, type, message) => {
    const notif = {
      id: 'n' + Date.now() + Math.random(),
      type,
      message,
      for: forUserId,
      read: false,
      time: new Date().toISOString().split('T')[0],
    };
    setNotifications(prev => [notif, ...prev]);
  }, []);

  const markNotificationRead = (notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    if (!user) return;
    setNotifications(prev => prev.map(n => (n.for === user.id || n.for === 'all_users') ? { ...n, read: true } : n));
  };

  // ── Derived ──
  const userNotifications = user
    ? notifications.filter(n => n.for === user.id || n.for === 'all_users' || (user.role === 'admin' && n.for === 'admin'))
    : [];

  const unreadCount = userNotifications.filter(n => !n.read).length;

  const userTeams = user
    ? teams.filter(t => t.members.some(m => m.id === user.id))
    : [];

  const orgProblems = user
    ? problems.filter(p => p.orgId === user.id)
    : [];

  const value = {
    // State
    user, problems, teams, evaluations, notifications: userNotifications,
    unreadCount, interests, archive, pendingOrgs, allOrgs, userTeams, orgProblems,
    DOMAINS,

    // Auth
    login, loginAs, logout, signupOrg,

    // Admin
    approveOrg, rejectOrg,

    // Problems
    postProblem,

    // Teams
    joinProblem, addTask, updateTaskStatus, sendMessage,

    // Evaluation
    evaluateTeam,

    // Stakeholder
    expressInterest,

    // Notifications
    markNotificationRead, markAllRead,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
