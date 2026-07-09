import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldAlert, Check, User, Shield, BookOpen, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/ui/Button';

const ROLES = [
  {
    id: 'Grant Writer',
    title: 'Grant Writer / Writer',
    desc: 'Apply for grants & manage submissions',
    icon: BookOpen,
    color: 'indigo',
  },
  {
    id: 'Grant Reviewer',
    title: 'Grant Reviewer / Manager',
    desc: 'Evaluate & approve incoming requests',
    icon: Layers,
    color: 'accent',
  },
  {
    id: 'Administrator',
    title: 'Administrator',
    desc: 'Manage team, workspace & settings',
    icon: Shield,
    color: 'emerald',
  },
];

export default function LoginPage() {
  const { login, signup, error, setError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // State toggles
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('Grant Writer');
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedText, setCopiedText] = useState('');

  // Get redirect path
  const from = location.state?.from?.pathname || '/dashboard';

  const resetForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setSelectedRole('Grant Writer');
    setError('');
  };

  const toggleView = () => {
    setIsSignUp(!isSignUp);
    resetForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) return;

    setIsLoading(true);
    setError('');

    setTimeout(() => {
      let success = false;
      if (isSignUp) {
        success = signup(name, email, password, selectedRole);
      } else {
        success = login(email, password);
      }
      
      setIsLoading(false);
      if (success) {
        navigate(from, { replace: true });
      }
    }, 850);
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(''), 2000);
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-navy-950 py-12 sm:px-6 lg:px-8">
      {/* Background radial glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[45%] left-[20%] h-[90%] w-[65%] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute -bottom-[35%] right-[10%] h-[80%] w-[55%] rounded-full bg-accent-950/20 blur-[100px]" />
      </div>

      <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="flex items-center gap-3"
          >
            <svg width="48" height="48" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shadow-lg rounded-xl">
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
            <span className="text-2xl font-bold tracking-tight text-white">GrantFlow</span>
          </motion.div>
        </div>

        <motion.h2
          key={isSignUp ? 'signup-title' : 'login-title'}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mt-6 text-center text-3xl font-extrabold tracking-tight text-white font-sans"
        >
          {isSignUp ? 'Create your account' : 'Sign in to your account'}
        </motion.h2>
        <p className="mt-2 text-center text-sm text-navy-300">
          {isSignUp ? 'Get started with role-based workspace access' : 'Manage grants, track applications, and view analytics'}
        </p>
      </div>

      <div className="relative z-10 mt-8 sm:mx-auto sm:w-full sm:max-w-xl px-4 sm:px-0">
        <motion.div
          layout
          transition={{ duration: 0.3 }}
          className="bg-navy-900/80 backdrop-blur-xl border border-navy-800 px-6 py-8 shadow-2xl rounded-2xl sm:px-10"
        >
          {/* Credentials helper display - only on Login view */}
          <AnimatePresence>
            {!isSignUp && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-6"
              >
                <div className="rounded-xl border border-indigo-500/20 bg-indigo-950/40 p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2 flex items-center justify-between">
                    <span>Demo Credentials</span>
                    <span className="text-[10px] lowercase text-navy-400">role: Administrator</span>
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-navy-300">Email:</span>
                      <div className="flex items-center gap-1.5">
                        <code className="text-white font-mono bg-navy-950 px-2 py-0.5 rounded text-xs">
                          demo@grantflow.com
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopy('demo@grantflow.com', 'email')}
                          className="text-indigo-400 hover:text-indigo-300 text-xs flex items-center transition-colors focus:outline-none"
                        >
                          {copiedText === 'email' ? <Check className="h-3.5 w-3.5 text-accent-400" /> : 'Copy'}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-navy-300">Password:</span>
                      <div className="flex items-center gap-1.5">
                        <code className="text-white font-mono bg-navy-950 px-2 py-0.5 rounded text-xs">
                          grantflow2026
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopy('grantflow2026', 'password')}
                          className="text-indigo-400 hover:text-indigo-300 text-xs flex items-center transition-colors focus:outline-none"
                        >
                          {copiedText === 'password' ? <Check className="h-3.5 w-3.5 text-accent-400" /> : 'Copy'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-start gap-3 rounded-lg bg-red-950/30 border border-red-500/30 p-3 text-red-200 text-sm"
              >
                <ShieldAlert className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}

            {/* Registration specific field: Name */}
            {isSignUp && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <label htmlFor="name" className="block text-sm font-semibold text-navy-200">
                  Full Name
                </label>
                <div className="mt-1 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-navy-500" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 bg-navy-950 border border-navy-800 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                    placeholder="Jane Doe"
                  />
                </div>
              </motion.div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-navy-200">
                Email Address
              </label>
              <div className="mt-1 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-navy-500" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 bg-navy-950 border border-navy-800 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-navy-200">
                Password
              </label>
              <div className="mt-1 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-navy-500" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-10 py-2.5 bg-navy-950 border border-navy-800 rounded-lg text-white placeholder-navy-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-navy-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Registration specific field: Role Selector Cards */}
            {isSignUp && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-2.5"
              >
                <label className="block text-sm font-semibold text-navy-200">
                  Select Your Role
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {ROLES.map((role) => {
                    const IconComponent = role.icon;
                    const isSelected = selectedRole === role.id;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setSelectedRole(role.id)}
                        className={`flex flex-col items-center justify-center p-3.5 rounded-xl border text-center transition-all focus:outline-none ${
                          isSelected
                            ? 'bg-indigo-950/60 border-indigo-500 ring-2 ring-indigo-500/20'
                            : 'bg-navy-950/40 border-navy-800 hover:border-navy-700 hover:bg-navy-900/40'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-indigo-600/20 text-indigo-400' : 'bg-navy-900 text-navy-400'} mb-2`}>
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold text-white block">
                          {role.id}
                        </span>
                        <span className="text-[10px] text-navy-400 mt-1 leading-tight block">
                          {role.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {!isSignUp && (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 bg-navy-950 border-navy-800 rounded text-indigo-600 focus:ring-indigo-500 focus:ring-offset-navy-900"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-navy-300">
                    Keep me logged in
                  </label>
                </div>
              </div>
            )}

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={isLoading || !email || !password || (isSignUp && !name)}
                className="relative py-3 flex justify-center items-center gap-2 text-white font-semibold shadow-glow overflow-hidden"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    {isSignUp ? 'Registering...' : 'Signing in...'}
                  </span>
                ) : (
                  <>
                    {isSignUp ? 'Create Account' : 'Sign In'} <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Account toggle text link at the bottom of the card */}
          <div className="mt-6 border-t border-navy-800 pt-6 text-center text-sm">
            <span className="text-navy-400">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            </span>
            <button
              type="button"
              onClick={toggleView}
              className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors focus:outline-none"
            >
              {isSignUp ? 'Sign In' : 'Create one'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
