import React from 'react';
import type { Message } from '../types';
import { Sender } from '../types';
import { BotIcon, UserIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;

  // A simple markdown-to-html converter
  const renderMarkdown = (text: string) => {
    // This is a very basic parser. For full markdown, a library like 'marked' or 'react-markdown' would be better.
    let html = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // bold
      .replace(/\*(.*?)\*/g, '<em>$1</em>') // italic
      .replace(/`(.*?)`/g, '<code>$1</code>') // inline code
      .replace(/^- (.*)/gm, '<ul><li>$1</li></ul>') // unordered list
      .replace(/\n/g, '<br />');

    // Consolidate adjacent lists
    html = html.replace(/<\/ul><br \/><ul>/g, '');
    
    return html;
  };

  if (isUser) {
    return (
      <div className="col-start-6 col-end-13 p-3 rounded-lg">
        <div className="flex items-center justify-start flex-row-reverse">
          <div className="flex items-center justify-center h-10 w-10 rounded-full bg-brand-secondary text-white flex-shrink-0">
            <UserIcon className="w-6 h-6"/>
          </div>
          <div className="relative mr-3 text-sm bg-brand-secondary text-white py-2 px-4 shadow rounded-xl">
            <div>{message.text}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="col-start-1 col-end-8 p-3 rounded-lg">
      <div className="flex flex-row items-start">
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-brand-primary text-white flex-shrink-0">
          <BotIcon className="w-6 h-6"/>
        </div>
        <div className="relative ml-3 text-sm bg-gray-100 py-2 px-4 shadow rounded-xl prose prose-sm max-w-none">
          <div dangerouslySetInnerHTML={{ __html: renderMarkdown(message.text) }} />
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
