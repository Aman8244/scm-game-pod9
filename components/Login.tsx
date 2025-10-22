"use client";

import React, { useState } from 'react';
import { BotIcon, LoginIcon } from './Icons';

interface LoginProps {
  onLogin: (username: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onLogin(username);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-brand-light">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-2xl">
        <div className="flex flex-col items-center">
            <div className="p-4 bg-brand-primary rounded-full mb-4">
                <BotIcon className="w-10 h-10 text-white" />
            </div>
          <h1 className="text-3xl font-bold text-center text-gray-dark">
            Welcome to SCM Game Bot
          </h1>
          <p className="mt-2 text-center text-gray-medium">
            Enter a username to begin your supply chain adventure!
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="relative">
             <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              className="w-full px-4 py-3 text-gray-dark bg-brand-light border-2 border-gray-light rounded-md focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition-all"
              placeholder="Your Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary transition-colors duration-300"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <LoginIcon className="h-5 w-5 text-blue-300 group-hover:text-blue-100" />
              </span>
              Start Learning
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
