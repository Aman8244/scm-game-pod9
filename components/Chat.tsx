"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { User, Message } from '../types';
import { Sender, SCMStageEnum } from '../types';
import Sidebar from './Sidebar';
import ChatMessage from './ChatMessage';
import { SendIcon } from './Icons';
import { getBotResponse, startChat } from '../services/geminiService';
import { BOT_GREETING } from '../constants';

interface ChatProps {
  user: User;
  onLogout: () => void;
}

const Chat: React.FC<ChatProps> = ({ user, onLogout }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeStage, setActiveStage] = useState<SCMStageEnum | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const getChatHistory = useCallback(() => {
    try {
        const storedHistory = localStorage.getItem(`chatHistory_${user.username}`);
        if (storedHistory) {
            return JSON.parse(storedHistory);
        }
    } catch (error) {
        console.error("Failed to parse chat history", error);
    }
    return [{ id: 'init', text: BOT_GREETING, sender: Sender.Bot }];
  }, [user.username]);

  useEffect(() => {
    const initialMessages = getChatHistory();
    setMessages(initialMessages);
    startChat(initialMessages);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.username]);

  useEffect(() => {
    if (messages.length > 0) {
        localStorage.setItem(`chatHistory_${user.username}`, JSON.stringify(messages));
    }
  }, [messages, user.username]);
  
  const handleSend = async (messageText?: string) => {
    const text = (messageText || input).trim();
    if (!text) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: Sender.User,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const botResponseText = await getBotResponse(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: Sender.Bot,
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
        console.error("Failed to get response:", error);
        const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: "Sorry, I'm having trouble connecting. Please try again later.",
            sender: Sender.Bot,
        };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  const handleStageSelect = (stage: SCMStageEnum) => {
    setActiveStage(stage);
    const prompt = `Let's learn about the ${stage} stage. Explain it to me with a simple example and a small challenge.`;
    handleSend(prompt);
  };

  return (
    <div className="flex h-screen antialiased text-gray-800 bg-brand-light">
      <div className="flex flex-row h-full w-full overflow-x-hidden">
        <Sidebar onSelectStage={handleStageSelect} activeStage={activeStage} user={user} onLogout={onLogout} />
        <div className="flex flex-col flex-auto h-full p-6">
          <div className="flex flex-col flex-auto flex-shrink-0 rounded-2xl bg-white shadow-xl h-full p-4">
            <div className="flex flex-col h-full overflow-x-auto mb-4">
              <div className="flex flex-col h-full">
                <div className="grid grid-cols-12 gap-y-2">
                  {messages.map((msg) => (
                    <ChatMessage key={msg.id} message={msg} />
                  ))}
                  {isLoading && (
                    <div className="col-start-1 col-end-8 p-3 rounded-lg">
                        <div className="flex flex-row items-center">
                            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-brand-primary text-white flex-shrink-0">B</div>
                            <div className="relative ml-3 text-sm bg-gray-100 py-2 px-4 shadow rounded-xl">
                                <div className="flex items-center space-x-1">
                                    <span className="block w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                    <span className="block w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
                                    <span className="block w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                                </div>
                            </div>
                        </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>
              </div>
            </div>
            <div className="flex flex-row items-center h-16 rounded-xl bg-white w-full px-4">
              <div className="flex-grow">
                <div className="relative w-full">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                    className="flex w-full border rounded-xl focus:outline-none focus:border-brand-secondary pl-4 h-12"
                    placeholder="Type your message..."
                    disabled={isLoading}
                  />
                </div>
              </div>
              <div className="ml-4">
                <button
                  onClick={() => handleSend()}
                  disabled={isLoading || !input.trim()}
                  className="flex items-center justify-center bg-brand-primary hover:bg-brand-secondary rounded-xl text-white px-4 py-3 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <SendIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
