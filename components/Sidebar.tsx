"use client";

import React from 'react';
import type { User, SCMStageEnum } from '../types';
import { SCM_STAGES } from '../constants';
import { BotIcon, LogoutIcon, UserIcon } from './Icons';

interface SidebarProps {
  onSelectStage: (stage: SCMStageEnum) => void;
  activeStage: SCMStageEnum | null;
  user: User;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onSelectStage, activeStage, user, onLogout }) => {
  return (
    <div className="flex flex-col py-8 pl-6 pr-2 w-72 bg-white flex-shrink-0 shadow-lg">
      <div className="flex flex-row items-center justify-center h-12 w-full">
        <div className="flex items-center justify-center rounded-2xl text-white bg-brand-primary h-10 w-10">
          <BotIcon className="w-6 h-6" />
        </div>
        <div className="ml-2 font-bold text-2xl text-gray-dark">ChainMaster</div>
      </div>
      <div className="flex flex-col items-center border-t border-b border-gray-200 mt-4 py-4">
        <div className="flex items-center justify-center h-20 w-20 rounded-full bg-brand-light border-2 border-brand-primary">
            <UserIcon className="h-10 w-10 text-brand-primary" />
        </div>
        <div className="mt-2 font-bold text-lg text-gray-dark">{user.username}</div>
        <div className="text-sm text-gray-500">SCM Apprentice</div>
      </div>
      <div className="flex flex-col mt-8">
        <div className="flex flex-row items-center justify-between text-xs">
          <span className="font-bold text-gray-dark">SCM Stages</span>
        </div>
        <div className="flex flex-col space-y-1 mt-4 -mx-2">
          {SCM_STAGES.map((stage) => (
            <button
              key={stage.id}
              onClick={() => onSelectStage(stage.id)}
              className={`flex flex-row items-center hover:bg-brand-light rounded-xl p-2 transition-colors ${activeStage === stage.id ? 'bg-brand-light border-r-4 border-brand-accent' : ''}`}
            >
              {stage.icon}
              <div className="ml-2 text-sm font-semibold text-gray-dark">{stage.name}</div>
            </button>
          ))}
        </div>
      </div>
      <button 
        onClick={onLogout}
        className="mt-auto flex flex-row items-center justify-center w-full bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg p-2 transition-colors"
      >
        <LogoutIcon className="w-5 h-5 mr-2" />
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
