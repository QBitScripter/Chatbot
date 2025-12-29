//Message Bubble.jsx

import { Bot, User } from 'lucide-react';

export default function MessageBubble({ message }) {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex gap-3 ${isBot ? 'justify-start' : 'justify-end'}`}>
      {isBot && (
        <div className="flex-shrink-0 w-18 h-18 rounded-full bg-green-600 flex items-center justify-center">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}

      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 ${
          isBot
            ? 'bg-white text-gray-800 shadow-sm border border-gray-100'
            : 'bg-green-600 text-white shadow-md'
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-line">
          {message.text}
        </p>
        <span
          className={`text-xs mt-1 block ${
            isBot ? 'text-gray-400' : 'text-green-100'
          }`}
        >
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      </div>

      {!isBot && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
          <User className="w-18 h-18 text-gray-600" />
        </div>
      )}
    </div>
  );
}
