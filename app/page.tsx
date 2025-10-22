"use client";

import React from 'react';
import Login from '../components/Login';
import Chat from '../components/Chat';
import { useAuth } from '../hooks/useAuth';

const HomePage: React.FC = () => {
  const { user, login, logout } = useAuth();

  if (!user) {
    return <Login onLogin={login} />;
  }

  return <Chat user={user} onLogout={logout} />;
};

export default HomePage;
