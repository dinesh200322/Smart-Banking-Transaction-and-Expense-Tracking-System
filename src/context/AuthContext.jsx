import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('bank_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('bank_theme') || 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('bank_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const login = (email, password, role = 'user') => {
    // Basic verification - this integrates with the BankContext mock storage
    const allUsers = JSON.parse(localStorage.getItem('bank_database_users')) || [];
    
    if (role === 'admin') {
      if (email === 'admin@bank.com' && password === 'admin123') {
        const adminUser = {
          id: 'admin-1',
          name: 'Super Administrator',
          email: 'admin@bank.com',
          role: 'admin',
          avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150',
          createdAt: new Date().toISOString()
        };
        setCurrentUser(adminUser);
        localStorage.setItem('bank_user', JSON.stringify(adminUser));
        return { success: true };
      }
      return { success: false, message: 'Invalid Admin Credentials' };
    }

    // Normal User check
    const matchedUser = allUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (matchedUser) {
      if (matchedUser.status === 'locked') {
        return { success: false, message: 'Your account is locked. Please contact support.' };
      }
      const userSession = {
        id: matchedUser.id,
        name: matchedUser.name,
        email: matchedUser.email,
        phone: matchedUser.phone,
        role: 'user',
        avatar: matchedUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
        accountNumber: matchedUser.accountNumber,
        balance: matchedUser.balance,
        createdAt: matchedUser.createdAt
      };
      setCurrentUser(userSession);
      localStorage.setItem('bank_user', JSON.stringify(userSession));
      return { success: true };
    }

    return { success: false, message: 'Invalid Email or Password' };
  };

  const register = (name, email, phone, password) => {
    const allUsers = JSON.parse(localStorage.getItem('bank_database_users')) || [];
    
    if (allUsers.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'Email address already registered' };
    }

    const newUserAccountNumber = String(Math.floor(1000000000 + Math.random() * 9000000000));
    const newUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      phone,
      password,
      accountNumber: newUserAccountNumber,
      balance: 10000, // Welcome gift balance
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      createdAt: new Date().toISOString()
    };

    const updatedUsers = [...allUsers, newUser];
    localStorage.setItem('bank_database_users', JSON.stringify(updatedUsers));
    
    // Also save corresponding transactions, audit logs, and expenses
    // Automatically trigger login for new user
    return login(email, password, 'user');
  };

  const updateProfile = (updatedDetails) => {
    if (!currentUser) return { success: false };

    const allUsers = JSON.parse(localStorage.getItem('bank_database_users')) || [];
    const updatedUsers = allUsers.map((user) => {
      if (user.id === currentUser.id) {
        return { ...user, ...updatedDetails };
      }
      return user;
    });

    localStorage.setItem('bank_database_users', JSON.stringify(updatedUsers));

    const updatedSession = { ...currentUser, ...updatedDetails };
    setCurrentUser(updatedSession);
    localStorage.setItem('bank_user', JSON.stringify(updatedSession));
    return { success: true };
  };

  const changePassword = (currentPassword, newPassword) => {
    if (!currentUser) return { success: false };

    const allUsers = JSON.parse(localStorage.getItem('bank_database_users')) || [];
    const userIndex = allUsers.findIndex((u) => u.id === currentUser.id);

    if (userIndex === -1 || allUsers[userIndex].password !== currentPassword) {
      return { success: false, message: 'Current password is incorrect' };
    }

    allUsers[userIndex].password = newPassword;
    localStorage.setItem('bank_database_users', JSON.stringify(allUsers));
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('bank_user');
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, updateProfile, changePassword, theme, toggleTheme }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
