"use client";

import { useState, useCallback, useEffect } from 'react';
import type { User } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('scm_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('scm_user');
    }
  }, []);

  const login = useCallback((username: string) => {
    if (username.trim()) {
      const newUser: User = { username: username.trim() };
      localStorage.setItem('scm_user', JSON.stringify(newUser));
      setUser(newUser);
    }
  }, []);

  const logout = useCallback(() => {
    const username = user?.username;
    if (username) {
        // Optional: clear chat history on logout
        // localStorage.removeItem(`chatHistory_${username}`);
    }
    localStorage.removeItem('scm_user');
    setUser(null);
  }, [user]);

  return { user, login, logout };
};
