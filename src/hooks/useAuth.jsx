import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const INITIAL_USERS = [
  {
    name: 'Demo User',
    email: 'demo@grantflow.com',
    password: 'grantflow2026',
    role: 'Administrator',
  },
];

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('gf_users_list');
    if (savedUsers) {
      try {
        return JSON.parse(savedUsers);
      } catch (e) {
        return INITIAL_USERS;
      }
    }
    localStorage.setItem('gf_users_list', JSON.stringify(INITIAL_USERS));
    return INITIAL_USERS;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('gf_auth_authenticated') === 'true';
  });

  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('gf_auth_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [error, setError] = useState('');

  const login = (email, password) => {
    setError('');
    const normalizedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    const foundUser = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === trimmedPassword
    );

    if (foundUser) {
      setIsAuthenticated(true);
      const userData = {
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
      };
      setUser(userData);
      sessionStorage.setItem('gf_auth_authenticated', 'true');
      sessionStorage.setItem('gf_auth_user', JSON.stringify(userData));
      return true;
    } else {
      setError('Invalid email or password. Please check your credentials or create an account.');
      return false;
    }
  };

  const signup = (name, email, password, role) => {
    setError('');
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedName || !normalizedEmail || !trimmedPassword || !role) {
      setError('All fields are required.');
      return false;
    }

    const emailExists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (emailExists) {
      setError('An account with this email address already exists.');
      return false;
    }

    const newUser = {
      name: trimmedName,
      email: normalizedEmail,
      password: trimmedPassword,
      role,
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('gf_users_list', JSON.stringify(updatedUsers));

    // Log the user in automatically after successful registration
    setIsAuthenticated(true);
    const userData = { name: trimmedName, email: normalizedEmail, role };
    setUser(userData);
    sessionStorage.setItem('gf_auth_authenticated', 'true');
    sessionStorage.setItem('gf_auth_user', JSON.stringify(userData));

    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    sessionStorage.removeItem('gf_auth_authenticated');
    sessionStorage.removeItem('gf_auth_user');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, error, login, signup, logout, setError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
