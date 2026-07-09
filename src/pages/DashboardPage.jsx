import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  Shield,
  Users,
  Settings,
  Plus,
  Search,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  DollarSign,
  Activity,
  LogOut,
  Bell,
  UserCheck,
  AlertCircle,
  PlusCircle,
  UserPlus,
  Menu,
  X,
  Filter,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import AnimatedCounter from '../components/ui/AnimatedCounter';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Page active states
  const [activeTab, setActiveTab] = useState('Overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  
  // Real-time states for Writers
  const [proposals, setProposals] = useState([
    { id: 1, title: 'AI Ethics in Public Health Research', funder: 'National Science Foundation', amount: 150000, status: 'Approved', category: 'Research', date: '2026-06-15' },
    { id: 2, title: 'STEM Outreach for Underrepresented Communities', funder: 'Gates Foundation', amount: 85000, status: 'In Review', category: 'Education', date: '2026-06-28' },
    { id: 3, title: 'Decarbonized Freight Transport Logistics', funder: 'Department of Energy', amount: 320000, status: 'Draft', category: 'Climate', date: '2026-07-02' },
    { id: 4, title: 'Urban Agriculture Expansion Program', funder: 'USDA Grant Office', amount: 45000, status: 'Rejected', category: 'Community', date: '2026-05-10' },
  ]);

  // Form states for Writer proposal submission
  const [isNewProposalModalOpen, setIsNewProposalModalOpen] = useState(false);
  const [newProposalTitle, setNewProposalTitle] = useState('');
  const [newProposalFunder, setNewProposalFunder] = useState('');
  const [newProposalAmount, setNewProposalAmount] = useState('');
  const [newProposalCategory, setNewProposalCategory] = useState('Research');

  // Real-time states for Reviewers
  const [pendingReviews, setPendingReviews] = useState([
    { id: 5, title: 'Clean Water Micro-Filtration Pilot', submittedBy: 'Sarah Jenkins', amount: 120000, date: '2026-07-01', description: 'Development and deployment of cost-effective micro-filtration devices in rural districts with limited water access.' },
    { id: 6, title: 'Open-Source Decentralized Science Data Hub', submittedBy: 'Dr. Marcus Vance', amount: 210000, date: '2026-07-03', description: 'Creating a decentralized platform for sharing genomic research datasets with privacy-preserving encryption protocols.' },
    { id: 7, title: 'Community Literacy Program Enhancement', submittedBy: 'Elena Rostova', amount: 35000, date: '2026-07-05', description: 'Expanding after-school tutoring programs and distributing bilingual learning kits for children aged 5-10.' },
  ]);
  const [reviewerDecisions, setReviewerDecisions] = useState({ approved: 18, rejected: 10 });
  const [reviewActionFeedback, setReviewActionFeedback] = useState(null);

  // Real-time states for Administrators
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Sarah Jenkins', email: 'sarah.j@grantflow.com', role: 'Grant Writer', status: 'Active' },
    { id: 2, name: 'Dr. Marcus Vance', email: 'marcus.v@grantflow.com', role: 'Grant Reviewer', status: 'Active' },
    { id: 3, name: 'Elena Rostova', email: 'elena.r@grantflow.com', role: 'Grant Writer', status: 'Active' },
    { id: 4, name: 'Demo User', email: 'demo@grantflow.com', role: 'Administrator', status: 'Active' },
  ]);
  const [isInviteUserOpen, setIsInviteUserOpen] = useState(false);
  const [newUserInviteName, setNewUserInviteName] = useState('');
  const [newUserInviteEmail, setNewUserInviteEmail] = useState('');
  const [newUserInviteRole, setNewUserInviteRole] = useState('Grant Writer');

  const [systemLogs, setSystemLogs] = useState([
    { id: 1, user: 'Demo User', action: 'Created new user workspace', time: '10 mins ago', type: 'system' },
    { id: 2, user: 'Dr. Marcus Vance', action: 'Approved proposal #5', time: '2 hours ago', type: 'approval' },
    { id: 3, user: 'Sarah Jenkins', action: 'Submitted proposal #8', time: '4 hours ago', type: 'submission' },
    { id: 4, user: 'System Check', action: 'Automated database backup completed', time: '12 hours ago', type: 'system' },
  ]);

  const [dashboardNotifications, setDashboardNotifications] = useState([
    { id: 1, title: 'New Review Assigned', text: 'You have a new proposal waiting for review.', unread: true },
    { id: 2, title: 'Proposal Funded', text: 'Proposal "AI Ethics" has been approved for funding!', unread: true },
  ]);

  // Handle Logout
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Add new proposal (Grant Writer)
  const handleCreateProposal = (e) => {
    e.preventDefault();
    if (!newProposalTitle || !newProposalFunder || !newProposalAmount) return;

    const newProposal = {
      id: Date.now(),
      title: newProposalTitle,
      funder: newProposalFunder,
      amount: parseFloat(newProposalAmount),
      status: 'In Review',
      category: newProposalCategory,
      date: new Date().toISOString().split('T')[0]
    };

    setProposals([newProposal, ...proposals]);
    
    // Add to system logs
    const newLog = {
      id: Date.now() + 1,
      user: user?.name || 'Grant Writer',
      action: `Submitted proposal "${newProposalTitle}"`,
      time: 'Just now',
      type: 'submission'
    };
    setSystemLogs([newLog, ...systemLogs]);

    // Reset Form
    setNewProposalTitle('');
    setNewProposalFunder('');
    setNewProposalAmount('');
    setIsNewProposalModalOpen(false);

    // Show temporary notification
    const newNotif = {
      id: Date.now() + 2,
      title: 'Proposal Submitted',
      text: `"${newProposalTitle}" was submitted successfully.`,
      unread: true
    };
    setDashboardNotifications([newNotif, ...dashboardNotifications]);
  };

  // Handle Review Actions (Grant Reviewer)
  const handleReviewDecision = (proposalId, approved) => {
    const foundProposal = pendingReviews.find(p => p.id === proposalId);
    if (!foundProposal) return;

    // Update Decision counts
    setReviewerDecisions(prev => ({
      approved: approved ? prev.approved + 1 : prev.approved,
      rejected: !approved ? prev.rejected + 1 : prev.rejected
    }));

    // Remove from queue
    setPendingReviews(prev => prev.filter(p => p.id !== proposalId));

    // Show feedback
    setReviewActionFeedback({
      title: foundProposal.title,
      approved
    });
    setTimeout(() => setReviewActionFeedback(null), 4000);

    // Add to system logs
    const newLog = {
      id: Date.now(),
      user: user?.name || 'Grant Reviewer',
      action: `${approved ? 'Approved' : 'Rejected'} proposal "${foundProposal.title}"`,
      time: 'Just now',
      type: approved ? 'approval' : 'rejection'
    };
    setSystemLogs([newLog, ...systemLogs]);
  };

  // Handle User Invite (Administrator)
  const handleInviteUser = (e) => {
    e.preventDefault();
    if (!newUserInviteName || !newUserInviteEmail) return;

    const newMember = {
      id: Date.now(),
      name: newUserInviteName,
      email: newUserInviteEmail,
      role: newUserInviteRole,
      status: 'Active'
    };

    setTeamMembers([...teamMembers, newMember]);

    // Add to system logs
    const newLog = {
      id: Date.now() + 1,
      user: user?.name || 'Administrator',
      action: `Invited new user ${newUserInviteName} (${newUserInviteRole})`,
      time: 'Just now',
      type: 'system'
    };
    setSystemLogs([newLog, ...systemLogs]);

    setNewUserInviteName('');
    setNewUserInviteEmail('');
    setIsInviteUserOpen(false);
  };

  // Clear notification
  const markNotificationRead = (id) => {
    setDashboardNotifications(
      dashboardNotifications.map(n => n.id === id ? { ...n, unread: false } : n)
    );
  };

  // Filter writer proposals
  const filteredProposals = proposals.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.funder.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'All' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate totals
  const totalAmountRequested = proposals.reduce((acc, curr) => acc + curr.amount, 0);
  const totalApprovedAmount = proposals
    .filter(p => p.status === 'Approved')
    .reduce((acc, curr) => acc + curr.amount, 0);

  // Dynamic Sidebar Navigation Config based on Role
  const sidebarLinks = [
    { name: 'Overview', icon: LayoutDashboard },
    { 
      name: user?.role === 'Grant Reviewer' ? 'Review Queue' : user?.role === 'Administrator' ? 'Team Control' : 'Grants Workspace',
      icon: user?.role === 'Grant Reviewer' ? Layers : user?.role === 'Administrator' ? Users : BookOpen 
    },
    { name: 'Activity Audit', icon: Activity },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-navy-950 text-slate-100 overflow-hidden font-sans">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-navy-900 border-r border-navy-800 shrink-0">
        <div className="flex items-center gap-3 px-6 h-16 border-b border-navy-800">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="rounded-lg shadow-md">
            <rect width="32" height="32" rx="8" fill="#4f46e5" />
            <path
              d="M8 22V10h4.5c2.2 0 3.5 1.1 3.5 2.8 0 1.2-.6 2.1-1.7 2.5 1.4.4 2.2 1.5 2.2 3 0 2.1-1.5 3.7-4.3 3.7H8zm2.5-9.5v3h1.8c.9 0 1.4-.4 1.4-1.1 0-.7-.5-1.1-1.4-1.1h-1.8zm0 4.5v3.5h2.1c1.1 0 1.7-.5 1.7-1.4 0-.9-.6-1.4-1.7-1.4h-2.1z"
              fill="#fff"
            />
            <path
              d="M17.5 22l3.2-12h2.6l3.2 12h-2.6l-.6-2.4h-3.2L19.1 22h-1.6zm3.4-4.6h2.1l-1-4.1-1.1 4.1z"
              fill="#34d399"
            />
          </svg>
          <span className="text-lg font-bold tracking-tight text-white">GrantFlow</span>
          <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.5 rounded font-mono uppercase font-bold tracking-wider">v2.0</span>
        </div>

        {/* Workspace details */}
        <div className="px-4 py-4 border-b border-navy-800/60 bg-navy-950/30">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent-400 animate-pulse" />
            <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Active Workspace</span>
          </div>
          <p className="text-sm font-semibold text-white mt-1 truncate">
            {user?.role === 'Administrator' ? 'GF Central Admin' : user?.role === 'Grant Reviewer' ? 'Internal Review Panel' : 'Primary Writer Hub'}
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.name;
            return (
              <button
                key={link.name}
                onClick={() => setActiveTab(link.name)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all focus:outline-none ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-glow'
                    : 'text-navy-300 hover:bg-navy-800 hover:text-white'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-navy-400'}`} />
                {link.name}
              </button>
            );
          })}
        </nav>

        {/* User Card & Logout bottom */}
        <div className="p-4 border-t border-navy-800 bg-navy-950/20">
          <div className="flex items-center gap-3 mb-4">
            <Avatar
              initials={user?.name ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'GF'}
              size="md"
              color={user?.role === 'Administrator' ? 'accent' : 'indigo'}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate leading-tight">{user?.name || 'Workspace User'}</p>
              <p className="text-[10px] font-bold text-navy-400 truncate tracking-wider uppercase mt-0.5">{user?.role || 'User'}</p>
            </div>
          </div>
          <Button
            variant="secondary"
            fullWidth
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 border border-navy-700 bg-navy-950 hover:bg-navy-800 text-navy-200"
          >
            <LogOut className="h-4 w-4" />
            Log Out
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed inset-y-0 left-0 z-50 w-64 bg-navy-900 border-r border-navy-800 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-navy-800">
                <div className="flex items-center gap-2">
                  <svg width="24" height="24" viewBox="0 0 32 32" fill="none" className="rounded-lg shadow-md">
                    <rect width="32" height="32" rx="8" fill="#4f46e5" />
                    <path d="M8 22V10h4.5c2.2 0 3.5 1.1 3.5 2.8 0 1.2-.6 2.1-1.7 2.5 1.4.4 2.2 1.5 2.2 3 0 2.1-1.5 3.7-4.3 3.7H8zm2.5-9.5v3h1.8c.9 0 1.4-.4 1.4-1.1 0-.7-.5-1.1-1.4-1.1h-1.8zm0 4.5v3.5h2.1c1.1 0 1.7-.5 1.7-1.4 0-.9-.6-1.4-1.7-1.4h-2.1z" fill="#fff" />
                  </svg>
                  <span className="text-lg font-bold text-white">GrantFlow</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="text-navy-400 hover:text-white">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex-1 px-3 py-4 space-y-1">
                {sidebarLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = activeTab === link.name;
                  return (
                    <button
                      key={link.name}
                      onClick={() => {
                        setActiveTab(link.name);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all focus:outline-none ${
                        isActive
                          ? 'bg-indigo-600 text-white'
                          : 'text-navy-300 hover:bg-navy-800 hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {link.name}
                    </button>
                  );
                })}
              </nav>

              <div className="p-4 border-t border-navy-800 bg-navy-950/20">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar
                    initials={user?.name ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'GF'}
                    size="md"
                  />
                  <div>
                    <p className="text-sm font-bold text-white leading-tight">{user?.name || 'Workspace User'}</p>
                    <p className="text-[10px] font-bold text-navy-400 tracking-wider uppercase mt-0.5">{user?.role}</p>
                  </div>
                </div>
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 border border-navy-700 bg-navy-950 text-navy-200"
                >
                  <LogOut className="h-4 w-4" />
                  Log Out
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Header bar */}
        <header className="h-16 border-b border-navy-800/60 flex items-center justify-between px-4 sm:px-8 bg-navy-900/40 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-1 rounded-lg text-navy-300 hover:text-white hover:bg-navy-800 focus:outline-none lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Workspace Dashboard</span>
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                <span className="text-xs font-medium text-navy-400">{activeTab}</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Role indicator badge */}
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider border ${
              user?.role === 'Administrator'
                ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/30'
                : user?.role === 'Grant Reviewer'
                ? 'bg-amber-950/40 text-amber-300 border-amber-500/30'
                : 'bg-indigo-950/40 text-indigo-300 border-indigo-500/30'
            }`}>
              <span className={`h-1.5 w-1.5 rounded-full ${
                user?.role === 'Administrator'
                  ? 'bg-emerald-400'
                  : user?.role === 'Grant Reviewer'
                  ? 'bg-amber-400'
                  : 'bg-indigo-400'
              }`} />
              {user?.role || 'Guest'}
            </span>

            {/* Quick notifications hub */}
            <div className="relative group">
              <button className="p-2 rounded-lg bg-navy-850 hover:bg-navy-800 text-navy-300 hover:text-white transition-colors relative focus:outline-none">
                <Bell className="h-5 w-5" />
                {dashboardNotifications.some(n => n.unread) && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500" />
                )}
              </button>

              {/* Notification dropdown on hover/click */}
              <div className="absolute right-0 mt-2 w-80 bg-navy-900 border border-navy-800 rounded-xl shadow-2xl overflow-hidden z-30 hidden group-hover:block hover:block">
                <div className="px-4 py-3 border-b border-navy-800 bg-navy-950/40 flex justify-between items-center">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Notifications</span>
                  <span className="text-[10px] bg-indigo-600/20 text-indigo-400 px-1.5 py-0.5 rounded font-bold">
                    {dashboardNotifications.filter(n => n.unread).length} New
                  </span>
                </div>
                <div className="max-h-60 overflow-y-auto divide-y divide-navy-800">
                  {dashboardNotifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className={`p-3.5 hover:bg-navy-800/40 transition-colors cursor-pointer ${n.unread ? 'bg-indigo-950/20' : ''}`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <p className={`text-xs font-bold ${n.unread ? 'text-white' : 'text-navy-300'}`}>{n.title}</p>
                        {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0 mt-1" />}
                      </div>
                      <p className="text-[11px] text-navy-400 mt-1 leading-normal">{n.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Pages based on Active Tab */}
        <main className="flex-1 p-4 sm:p-8 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              {activeTab === 'Overview' && (
                <div className="space-y-6">
                  {/* Banner Welcome */}
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-indigo-950 via-navy-900 to-indigo-900 border border-indigo-500/20 p-6 sm:p-8">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent pointer-events-none" />
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-indigo-400 animate-pulse" />
                          <span className="text-xs font-bold text-indigo-300 uppercase tracking-widest">Platform Sync Active</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                          Welcome back, {user?.name || 'Workspace User'}!
                        </h2>
                        <p className="text-sm text-navy-300 mt-1.5 max-w-xl">
                          Here is the active status of your grant pipelines. You have access as a <span className="font-semibold text-indigo-300">{user?.role}</span>.
                        </p>
                      </div>
                      {user?.role === 'Grant Writer' && (
                        <Button
                          variant="accent"
                          size="md"
                          onClick={() => setIsNewProposalModalOpen(true)}
                          className="flex items-center gap-2 hover:shadow-glow self-start md:self-center"
                        >
                          <Plus className="h-4.5 w-4.5" /> New Proposal
                        </Button>
                      )}
                      {user?.role === 'Administrator' && (
                        <Button
                          variant="accent"
                          size="md"
                          onClick={() => setIsInviteUserOpen(true)}
                          className="flex items-center gap-2 hover:shadow-glow self-start md:self-center"
                        >
                          <UserPlus className="h-4.5 w-4.5" /> Invite Team Member
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Feedback Banner for Reviewer */}
                  {reviewActionFeedback && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`p-4 rounded-xl border flex items-center gap-3 ${
                        reviewActionFeedback.approved 
                          ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
                          : 'bg-rose-950/40 border-rose-500/30 text-rose-200'
                      }`}
                    >
                      {reviewActionFeedback.approved ? <CheckCircle className="h-5 w-5 text-emerald-400" /> : <XCircle className="h-5 w-5 text-rose-400" />}
                      <div className="flex-1 text-sm">
                        Proposal <span className="font-bold">"{reviewActionFeedback.title}"</span> has been successfully {reviewActionFeedback.approved ? 'APPROVED' : 'REJECTED'}.
                      </div>
                    </motion.div>
                  )}

                  {/* General Dashboard Statistics Grid depending on user role */}
                  {user?.role === 'Grant Writer' && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Active Proposals</span>
                          <div className="p-2 rounded-lg bg-indigo-600/10 text-indigo-400"><FileText className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            <AnimatedCounter value={filteredProposals.length} />
                          </h3>
                          <p className="text-[11px] text-navy-400 mt-1">Simulated updates</p>
                        </div>
                      </Card>

                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Total Requested</span>
                          <div className="p-2 rounded-lg bg-indigo-600/10 text-indigo-400"><DollarSign className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            $<AnimatedCounter value={totalAmountRequested / 1000} suffix="K" />
                          </h3>
                          <p className="text-[11px] text-navy-400 mt-1">Across all categories</p>
                        </div>
                      </Card>

                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Funded/Approved</span>
                          <div className="p-2 rounded-lg bg-accent-500/10 text-accent-400"><CheckCircle className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            $<AnimatedCounter value={totalApprovedAmount / 1000} suffix="K" />
                          </h3>
                          <p className="text-[11px] text-accent-400 mt-1">Successfully secured funds</p>
                        </div>
                      </Card>

                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Success Rate</span>
                          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><TrendingUp className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            <AnimatedCounter value={75} suffix="%" />
                          </h3>
                          <p className="text-[11px] text-navy-400 mt-1">Avg 12 proposals submitted</p>
                        </div>
                      </Card>
                    </div>
                  )}

                  {user?.role === 'Grant Reviewer' && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Pending Evaluation</span>
                          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400"><Clock className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            <AnimatedCounter value={pendingReviews.length} />
                          </h3>
                          <p className="text-[11px] text-amber-400 mt-1">Requires reviewer decision</p>
                        </div>
                      </Card>

                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Total Reviewed</span>
                          <div className="p-2 rounded-lg bg-indigo-600/10 text-indigo-400"><UserCheck className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            <AnimatedCounter value={reviewerDecisions.approved + reviewerDecisions.rejected} />
                          </h3>
                          <p className="text-[11px] text-navy-400 mt-1">Lifetime reviewed count</p>
                        </div>
                      </Card>

                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Approved Decisions</span>
                          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><CheckCircle className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            <AnimatedCounter value={reviewerDecisions.approved} />
                          </h3>
                          <p className="text-[11px] text-emerald-400 mt-1">Funding approved</p>
                        </div>
                      </Card>

                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Rejected Decisions</span>
                          <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400"><XCircle className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            <AnimatedCounter value={reviewerDecisions.rejected} />
                          </h3>
                          <p className="text-[11px] text-navy-400 mt-1">Declined applications</p>
                        </div>
                      </Card>
                    </div>
                  )}

                  {user?.role === 'Administrator' && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Total Active Users</span>
                          <div className="p-2 rounded-lg bg-indigo-600/10 text-indigo-400"><Users className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            <AnimatedCounter value={teamMembers.length} />
                          </h3>
                          <p className="text-[11px] text-navy-400 mt-1">Cross-role team members</p>
                        </div>
                      </Card>

                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Active Workspace Grants</span>
                          <div className="p-2 rounded-lg bg-accent-500/10 text-accent-400"><BookOpen className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            <AnimatedCounter value={proposals.length} />
                          </h3>
                          <p className="text-[11px] text-navy-400 mt-1">Currently in-flight or completed</p>
                        </div>
                      </Card>

                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">System Operations Health</span>
                          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><Activity className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            <AnimatedCounter value={99} suffix=".9%" />
                          </h3>
                          <p className="text-[11px] text-emerald-400 mt-1">All subsystems operational</p>
                        </div>
                      </Card>

                      <Card hover className="bg-navy-900 border-navy-800/80 p-5 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <span className="text-xs font-bold text-navy-400 uppercase tracking-wider">Audited Logs Count</span>
                          <div className="p-2 rounded-lg bg-navy-700/50 text-navy-300"><Shield className="h-5 w-5" /></div>
                        </div>
                        <div className="mt-4">
                          <h3 className="text-3xl font-extrabold text-white">
                            <AnimatedCounter value={systemLogs.length} />
                          </h3>
                          <p className="text-[11px] text-navy-400 mt-1">Secured records in log</p>
                        </div>
                      </Card>
                    </div>
                  )}

                  {/* Main Grid Content - Overview */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left 2 Columns: Table of Content based on Role */}
                    <div className="lg:col-span-2 space-y-6">
                      <Card className="bg-navy-900 border-navy-800/80 p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                          <div>
                            <h3 className="text-lg font-bold text-white">
                              {user?.role === 'Grant Reviewer' ? 'Incoming Evaluative Queue' : user?.role === 'Administrator' ? 'System Team Roster' : 'Grant Proposal Pipelines'}
                            </h3>
                            <p className="text-xs text-navy-400 mt-0.5">
                              {user?.role === 'Grant Reviewer' ? 'Evaluate proposals requesting organizational backing' : user?.role === 'Administrator' ? 'Manage workspace roles and directory access' : 'Manage your grant proposals and status updates'}
                            </p>
                          </div>
                          {user?.role === 'Grant Writer' && (
                            <div className="flex items-center gap-2">
                              <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-navy-500" />
                                <input
                                  type="text"
                                  placeholder="Search title..."
                                  value={searchQuery}
                                  onChange={(e) => setSearchQuery(e.target.value)}
                                  className="bg-navy-950 border border-navy-800 text-xs rounded-lg pl-8 pr-3 py-2 w-44 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                />
                              </div>
                              <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="bg-navy-950 border border-navy-800 text-xs rounded-lg px-2 py-2 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                              >
                                <option value="All">All Categories</option>
                                <option value="Research">Research</option>
                                <option value="Education">Education</option>
                                <option value="Climate">Climate</option>
                                <option value="Community">Community</option>
                              </select>
                            </div>
                          )}
                        </div>

                        {/* List rendering */}
                        <div className="overflow-x-auto">
                          {user?.role === 'Grant Writer' && (
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="border-b border-navy-800 text-xs font-bold text-navy-400 uppercase tracking-wider">
                                  <th className="pb-3 font-semibold">Proposal</th>
                                  <th className="pb-3 font-semibold">Funder</th>
                                  <th className="pb-3 font-semibold">Requested</th>
                                  <th className="pb-3 font-semibold">Category</th>
                                  <th className="pb-3 font-semibold text-right">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-navy-800/55 text-sm">
                                {filteredProposals.length > 0 ? (
                                  filteredProposals.map((proposal) => (
                                    <tr key={proposal.id} className="hover:bg-navy-850/20 transition-colors">
                                      <td className="py-3.5 pr-3">
                                        <div className="font-semibold text-white">{proposal.title}</div>
                                        <div className="text-[11px] text-navy-500 mt-0.5">Submitted {proposal.date}</div>
                                      </td>
                                      <td className="py-3.5 text-navy-300">{proposal.funder}</td>
                                      <td className="py-3.5 font-mono text-white font-semibold">
                                        ${proposal.amount.toLocaleString()}
                                      </td>
                                      <td className="py-3.5">
                                        <span className="text-[11px] bg-navy-800 text-navy-300 px-2 py-0.5 rounded-full font-medium">
                                          {proposal.category}
                                        </span>
                                      </td>
                                      <td className="py-3.5 text-right">
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                          proposal.status === 'Approved'
                                            ? 'bg-emerald-500/10 text-emerald-400'
                                            : proposal.status === 'In Review'
                                            ? 'bg-indigo-500/10 text-indigo-400'
                                            : proposal.status === 'Draft'
                                            ? 'bg-navy-800 text-navy-400'
                                            : 'bg-rose-500/10 text-rose-400'
                                        }`}>
                                          {proposal.status}
                                        </span>
                                      </td>
                                    </tr>
                                  ))
                                ) : (
                                  <tr>
                                    <td colSpan="5" className="py-8 text-center text-navy-400 text-xs">
                                      No proposals found matching query.
                                    </td>
                                  </tr>
                                )}
                              </tbody>
                            </table>
                          )}

                          {user?.role === 'Grant Reviewer' && (
                            <div className="space-y-4">
                              {pendingReviews.length > 0 ? (
                                pendingReviews.map((rev) => (
                                  <div
                                    key={rev.id}
                                    className="p-4 rounded-xl bg-navy-950/60 border border-navy-800 hover:border-navy-700/80 transition-all flex flex-col md:flex-row justify-between gap-4"
                                  >
                                    <div className="space-y-1.5 max-w-xl">
                                      <div className="flex items-center gap-2.5">
                                        <span className="text-[10px] bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-mono font-bold tracking-wider uppercase">Pending Audit</span>
                                        <span className="text-xs text-navy-400">Amount Requested: <strong className="text-white">${rev.amount.toLocaleString()}</strong></span>
                                      </div>
                                      <h4 className="text-base font-bold text-white leading-tight">{rev.title}</h4>
                                      <p className="text-xs text-navy-300 leading-normal">{rev.description}</p>
                                      <div className="text-[11px] text-navy-500">
                                        Submitted by <span className="font-semibold text-navy-300">{rev.submittedBy}</span> on {rev.date}
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                                      <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => handleReviewDecision(rev.id, false)}
                                        className="border-rose-500/30 text-rose-400 bg-rose-950/20 hover:bg-rose-900/20"
                                      >
                                        Decline
                                      </Button>
                                      <Button
                                        variant="primary"
                                        size="sm"
                                        onClick={() => handleReviewDecision(rev.id, true)}
                                        className="bg-emerald-600 hover:bg-emerald-700 focus-visible:ring-emerald-500 text-white"
                                      >
                                        Approve Funding
                                      </Button>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <div className="py-12 text-center flex flex-col items-center justify-center bg-navy-950/40 rounded-xl border border-dashed border-navy-800">
                                  <CheckCircle className="h-10 w-10 text-emerald-400 mb-2" />
                                  <h4 className="text-sm font-bold text-white">Review queue is empty!</h4>
                                  <p className="text-xs text-navy-400 mt-1 max-w-xs px-4">
                                    Awesome work. You have evaluated all pending grant proposals in your workspace.
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          {user?.role === 'Administrator' && (
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="border-b border-navy-800 text-xs font-bold text-navy-400 uppercase tracking-wider">
                                  <th className="pb-3 font-semibold">User Details</th>
                                  <th className="pb-3 font-semibold">Workspace Access Role</th>
                                  <th className="pb-3 font-semibold">Network State</th>
                                  <th className="pb-3 font-semibold text-right">Actions</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-navy-800/55 text-sm">
                                {teamMembers.map((member) => (
                                  <tr key={member.id} className="hover:bg-navy-850/20 transition-colors">
                                    <td className="py-3.5 pr-3">
                                      <div className="flex items-center gap-3">
                                        <Avatar
                                          initials={member.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}
                                          size="sm"
                                          color={member.role === 'Administrator' ? 'accent' : 'indigo'}
                                        />
                                        <div>
                                          <div className="font-semibold text-white">{member.name}</div>
                                          <div className="text-[11px] text-navy-500 mt-0.5">{member.email}</div>
                                        </div>
                                      </div>
                                    </td>
                                    <td className="py-3.5 text-navy-300">
                                      <span className="font-medium text-xs text-slate-200 bg-navy-800 px-2 py-1 rounded">
                                        {member.role}
                                      </span>
                                    </td>
                                    <td className="py-3.5">
                                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                                        {member.status}
                                      </span>
                                    </td>
                                    <td className="py-3.5 text-right">
                                      <button 
                                        disabled={member.email === 'demo@grantflow.com'} 
                                        className="text-xs text-navy-400 hover:text-rose-400 transition-colors disabled:opacity-30 disabled:pointer-events-none"
                                        onClick={() => setTeamMembers(teamMembers.filter(t => t.id !== member.id))}
                                      >
                                        Revoke Access
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          )}
                        </div>
                      </Card>
                    </div>

                    {/* Right 1 Column: Workspace Activity Log & Quick actions */}
                    <div className="space-y-6">
                      <Card className="bg-navy-900 border-navy-800/80 p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="text-base font-bold text-white flex items-center gap-2">
                              <Activity className="h-4.5 w-4.5 text-indigo-400" />
                              System Audit Log
                            </h3>
                            <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
                          </div>
                          <div className="space-y-4">
                            {systemLogs.slice(0, 4).map((log) => (
                              <div key={log.id} className="text-xs border-b border-navy-800/50 pb-3 last:border-0 last:pb-0">
                                <div className="flex justify-between items-start">
                                  <span className="font-semibold text-white">{log.user}</span>
                                  <span className="text-[10px] text-navy-500 font-medium">{log.time}</span>
                                </div>
                                <p className="text-navy-300 mt-1 text-[11px] leading-relaxed">{log.action}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                        <button
                          onClick={() => setActiveTab('Activity Audit')}
                          className="mt-6 w-full py-2 bg-navy-950 border border-navy-800 rounded-lg text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:bg-navy-800/30 transition-all flex items-center justify-center gap-1"
                        >
                          View Full Audit <ChevronRight className="h-3 w-3" />
                        </button>
                      </Card>

                      {/* Quick Guide card */}
                      <Card className="bg-gradient-to-br from-indigo-950/40 to-navy-900 border border-navy-800/80 p-5">
                        <h4 className="text-sm font-bold text-white flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-accent-400" />
                          Quick Workspace Guide
                        </h4>
                        <p className="text-xs text-navy-300 mt-2 leading-relaxed">
                          Your active session is fully simulated locally using React states. All actions (creating proposals, approving funding, revoking user access) will react instantly in the UI.
                        </p>
                      </Card>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Grants Workspace' && (
                <Card className="bg-navy-900 border-navy-800/80 p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-white">Interactive Grants Hub</h3>
                      <p className="text-xs text-navy-400 mt-1">Submit, filter, search, and view all grant application statuses.</p>
                    </div>
                    <Button variant="primary" size="sm" onClick={() => setIsNewProposalModalOpen(true)} className="flex items-center gap-1">
                      <Plus className="h-4 w-4" /> Add Proposal
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredProposals.map(p => (
                      <div key={p.id} className="p-5 rounded-2xl bg-navy-950/70 border border-navy-800 hover:border-navy-700/80 transition-all space-y-4">
                        <div className="flex justify-between items-start">
                          <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded font-mono ${
                            p.status === 'Approved'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : p.status === 'In Review'
                              ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                              : 'bg-navy-800 text-navy-300'
                          }`}>
                            {p.status}
                          </span>
                          <span className="text-[11px] text-navy-500">{p.date}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-white text-base leading-snug">{p.title}</h4>
                          <p className="text-xs text-navy-400 mt-1">Funder: {p.funder}</p>
                        </div>
                        <div className="border-t border-navy-850 pt-3 flex justify-between items-center">
                          <span className="text-xs text-navy-400">Requested Amount</span>
                          <span className="font-bold text-white font-mono text-sm">${p.amount.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'Review Queue' && (
                <Card className="bg-navy-900 border-navy-800/80 p-6">
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-white">Review Board Queue</h3>
                    <p className="text-xs text-navy-400 mt-1">Assess and evaluate the in-flight grant proposals needing institutional backing.</p>
                  </div>
                  {/* Reuse pending evaluation listing */}
                  <div className="space-y-4">
                    {pendingReviews.length > 0 ? (
                      pendingReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-5 rounded-xl bg-navy-950/60 border border-navy-800 hover:border-navy-700/80 transition-all flex flex-col md:flex-row justify-between gap-4"
                        >
                          <div className="space-y-2 max-w-2xl">
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-mono font-bold uppercase">Pending Evaluation</span>
                              <span className="text-xs text-navy-400">Request Amount: <strong className="text-white">${rev.amount.toLocaleString()}</strong></span>
                            </div>
                            <h4 className="text-base font-bold text-white">{rev.title}</h4>
                            <p className="text-xs text-navy-300 leading-normal">{rev.description}</p>
                            <div className="text-[11px] text-navy-500">
                              Submitted by <span className="font-semibold text-navy-300">{rev.submittedBy}</span> on {rev.date}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => handleReviewDecision(rev.id, false)}
                              className="border-rose-500/30 text-rose-400 bg-rose-950/20 hover:bg-rose-900/20"
                            >
                              Decline
                            </Button>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handleReviewDecision(rev.id, true)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white"
                            >
                              Approve Funding
                            </Button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-16 text-center flex flex-col items-center justify-center bg-navy-950/40 rounded-xl border border-dashed border-navy-800">
                        <CheckCircle className="h-12 w-12 text-emerald-400 mb-2" />
                        <h4 className="text-base font-bold text-white">Review queue is empty!</h4>
                        <p className="text-xs text-navy-400 mt-1 max-w-xs px-4">
                          All submitted proposals evaluated. Updates will arrive in real-time as grant writers submit proposals.
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              )}

              {activeTab === 'Team Control' && (
                <Card className="bg-navy-900 border-navy-800/80 p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-white">User Directory</h3>
                      <p className="text-xs text-navy-400 mt-1">Manage network access roles and invite staff members to your secure tenant space.</p>
                    </div>
                    <Button variant="primary" size="sm" onClick={() => setIsInviteUserOpen(true)} className="flex items-center gap-1">
                      <UserPlus className="h-4 w-4" /> Invite Member
                    </Button>
                  </div>
                  {/* Reuse team listings */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-navy-800 text-xs font-bold text-navy-400 uppercase tracking-wider">
                          <th className="pb-3">User Details</th>
                          <th className="pb-3">Workspace Role</th>
                          <th className="pb-3">Access State</th>
                          <th className="pb-3 text-right">Directory Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-navy-800/55 text-sm">
                        {teamMembers.map((member) => (
                          <tr key={member.id} className="hover:bg-navy-850/20 transition-colors">
                            <td className="py-4">
                              <div className="flex items-center gap-3">
                                <Avatar
                                  initials={member.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}
                                  size="sm"
                                  color={member.role === 'Administrator' ? 'accent' : 'indigo'}
                                />
                                <div>
                                  <div className="font-semibold text-white">{member.name}</div>
                                  <div className="text-[11px] text-navy-500 mt-0.5">{member.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 text-navy-300">
                              <span className="font-semibold text-xs text-slate-200 bg-navy-850 px-2 py-1 rounded border border-navy-800">
                                {member.role}
                              </span>
                            </td>
                            <td className="py-4">
                              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                {member.status}
                              </span>
                            </td>
                            <td className="py-4 text-right">
                              <button
                                disabled={member.email === 'demo@grantflow.com'}
                                className="text-xs text-rose-400 hover:text-rose-300 hover:underline transition-colors disabled:opacity-30 disabled:pointer-events-none"
                                onClick={() => setTeamMembers(teamMembers.filter(t => t.id !== member.id))}
                              >
                                Revoke Workspace Access
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )}

              {activeTab === 'Activity Audit' && (
                <Card className="bg-navy-900 border-navy-800/80 p-6">
                  <div className="mb-6 flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-bold text-white">Subsystem Activity Audit</h3>
                      <p className="text-xs text-navy-400 mt-1">Tamper-proof logs detailing operational, submission, and review activities in the workspace.</p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => setSystemLogs([
                      { id: Date.now(), user: 'System', action: 'Activity Audit report compiled & requested', time: 'Just now', type: 'system' },
                      ...systemLogs
                    ])}>
                      Compile Audit
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {systemLogs.map((log) => (
                      <div key={log.id} className="p-4 rounded-xl bg-navy-950/60 border border-navy-800/60 flex items-start gap-4 hover:border-navy-700/50 transition-all">
                        <div className={`p-2 rounded-lg mt-0.5 shrink-0 ${
                          log.type === 'approval'
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : log.type === 'rejection'
                            ? 'bg-rose-500/10 text-rose-400'
                            : log.type === 'submission'
                            ? 'bg-indigo-500/10 text-indigo-400'
                            : 'bg-navy-800 text-navy-400'
                        }`}>
                          <Activity className="h-4.5 w-4.5" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between items-center">
                            <h4 className="text-sm font-bold text-white leading-none">{log.user}</h4>
                            <span className="text-[10px] text-navy-500">{log.time}</span>
                          </div>
                          <p className="text-xs text-navy-300">{log.action}</p>
                          <span className="text-[9px] uppercase tracking-wider text-navy-500 font-mono">ID: {log.id}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {activeTab === 'Settings' && (
                <Card className="bg-navy-900 border-navy-800/80 p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">Workspace Configuration</h3>
                    <p className="text-xs text-navy-400 mt-1">Adjust notification delivery, security protocols, and workspace parameters.</p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-4 border border-navy-800 p-5 rounded-xl bg-navy-950/40">
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        <Bell className="h-4.5 w-4.5 text-indigo-400" /> Notifications Settings
                      </h4>
                      <div className="space-y-3">
                        <label className="flex items-center gap-2 text-xs text-navy-300">
                          <input type="checkbox" defaultChecked className="rounded bg-navy-900 border-navy-700" />
                          Email digest of pending reviews (daily)
                        </label>
                        <label className="flex items-center gap-2 text-xs text-navy-300">
                          <input type="checkbox" defaultChecked className="rounded bg-navy-900 border-navy-700" />
                          Push notifications on proposal approval
                        </label>
                        <label className="flex items-center gap-2 text-xs text-navy-300">
                          <input type="checkbox" className="rounded bg-navy-900 border-navy-700" />
                          Send weekly team workspace statistics summary
                        </label>
                      </div>
                    </div>

                    <div className="space-y-4 border border-navy-800 p-5 rounded-xl bg-navy-950/40">
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        <Shield className="h-4.5 w-4.5 text-indigo-400" /> Security Controls
                      </h4>
                      <div className="space-y-3">
                        <label className="flex items-center gap-2 text-xs text-navy-300">
                          <input type="checkbox" defaultChecked disabled className="rounded bg-navy-900 border-navy-700" />
                          Enforce OAuth login protocols
                        </label>
                        <label className="flex items-center gap-2 text-xs text-navy-300">
                          <input type="checkbox" defaultChecked className="rounded bg-navy-900 border-navy-700" />
                          Require approval comments for budget decline
                        </label>
                        <label className="flex items-center gap-2 text-xs text-navy-300">
                          <input type="checkbox" defaultChecked className="rounded bg-navy-900 border-navy-700" />
                          Logs auditing rotation frequency (90 days)
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-navy-800">
                    <Button variant="primary" size="sm" onClick={() => alert('Settings simulation saved successfully!')}>
                      Save Configuration
                    </Button>
                  </div>
                </Card>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* MODAL: New Proposal Creation Overlay (Grant Writer) */}
      <AnimatePresence>
        {isNewProposalModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNewProposalModalOpen(false)}
              className="absolute inset-0 bg-black"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg bg-navy-900 border border-navy-800 rounded-2xl shadow-2xl p-6 overflow-hidden z-10"
            >
              <div className="flex justify-between items-center border-b border-navy-800 pb-4">
                <h3 className="text-base font-bold text-white">Draft Grant Proposal</h3>
                <button onClick={() => setIsNewProposalModalOpen(false)} className="text-navy-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleCreateProposal} className="space-y-4 mt-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-300 uppercase tracking-wider mb-1.5">Proposal Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AI-Assisted Clinical Diagnosis Outreach"
                    value={newProposalTitle}
                    onChange={(e) => setNewProposalTitle(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy-300 uppercase tracking-wider mb-1.5">Funder Entity</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. NSF Foundation"
                      value={newProposalFunder}
                      onChange={(e) => setNewProposalFunder(e.target.value)}
                      className="w-full bg-navy-950 border border-navy-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-300 uppercase tracking-wider mb-1.5">Budget Amount ($)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 75000"
                      value={newProposalAmount}
                      onChange={(e) => setNewProposalAmount(e.target.value)}
                      className="w-full bg-navy-950 border border-navy-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-300 uppercase tracking-wider mb-1.5">Category Class</label>
                  <select
                    value={newProposalCategory}
                    onChange={(e) => setNewProposalCategory(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="Research">Research</option>
                    <option value="Education">Education</option>
                    <option value="Climate">Climate</option>
                    <option value="Community">Community</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-navy-800 mt-6">
                  <Button type="button" variant="secondary" size="sm" onClick={() => setIsNewProposalModalOpen(false)}>
                    Discard Draft
                  </Button>
                  <Button type="submit" variant="primary" size="sm">
                    Submit to Board
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: Invite Team Member (Administrator) */}
      <AnimatePresence>
        {isInviteUserOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsInviteUserOpen(false)}
              className="absolute inset-0 bg-black"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-navy-900 border border-navy-800 rounded-2xl shadow-2xl p-6 overflow-hidden z-10"
            >
              <div className="flex justify-between items-center border-b border-navy-800 pb-4">
                <h3 className="text-base font-bold text-white">Invite Workspace Member</h3>
                <button onClick={() => setIsInviteUserOpen(false)} className="text-navy-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleInviteUser} className="space-y-4 mt-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-300 uppercase tracking-wider mb-1.5">User Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Miller"
                    value={newUserInviteName}
                    onChange={(e) => setNewUserInviteName(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-300 uppercase tracking-wider mb-1.5">User Work Email</label>
                  <input
                    type="email"
                    required
                    placeholder="jane.m@grantflow.com"
                    value={newUserInviteEmail}
                    onChange={(e) => setNewUserInviteEmail(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-300 uppercase tracking-wider mb-1.5">Assign Workspace Role</label>
                  <select
                    value={newUserInviteRole}
                    onChange={(e) => setNewUserInviteRole(e.target.value)}
                    className="w-full bg-navy-950 border border-navy-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="Grant Writer">Grant Writer</option>
                    <option value="Grant Reviewer">Grant Reviewer</option>
                    <option value="Administrator">Administrator</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-navy-800 mt-6">
                  <Button type="button" variant="secondary" size="sm" onClick={() => setIsInviteUserOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" size="sm">
                    Invite Member
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
