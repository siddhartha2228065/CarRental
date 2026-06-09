import React, { useContext, useState, useEffect, useRef } from 'react';
import { AppContext } from '../context/AppContext';

const ChatWidget = ({ chatId, onClose }) => {
  const { chats, sendMessage, user } = useContext(AppContext);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const activeChat = chats.find(c => c.id === chatId);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages, isTyping]);

  if (!activeChat) return null;

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Send customer message
    sendMessage(chatId, inputText, 'customer');
    setInputText('');

    // Simulate owner typing animation
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 1300);
  };

  return (
    <div className="fixed bottom-6 right-6 w-90 max-sm:w-[calc(100vw-2rem)] max-sm:bottom-4 max-sm:right-4 h-[440px] bg-white border border-gray-150 rounded-2xl shadow-2xl z-[1500] overflow-hidden flex flex-col animate-slideUp font-sans select-none">
      {/* Widget Header */}
      <div className="bg-primary p-4 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              src={activeChat.carImage} 
              alt="" 
              className="w-10 h-7 rounded object-cover border border-white/20 shrink-0" 
            />
            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-green-500 border-2 border-primary rounded-full"></span>
          </div>
          <div>
            <h4 className="text-xs font-bold leading-none">{activeChat.carBrand} {activeChat.carModel}</h4>
            <span className="text-[10px] text-white/80 mt-1 block">Host (Online)</span>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer focus:outline-none"
        >
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50/50">
        {activeChat.messages.map((msg, i) => {
          const isCustomer = msg.sender === 'customer';
          return (
            <div 
              key={i} 
              className={`flex items-end gap-2 ${isCustomer ? 'justify-end' : 'justify-start'}`}
            >
              {!isCustomer && (
                <div className="w-6 h-6 rounded-full bg-blue-50 text-primary flex items-center justify-center text-[10px] font-bold shrink-0">
                  H
                </div>
              )}
              <div 
                className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                  isCustomer 
                    ? 'bg-primary text-white rounded-br-none shadow-sm' 
                    : 'bg-white border border-gray-150 text-gray-800 rounded-bl-none shadow-xxs'
                }`}
              >
                <p>{msg.text}</p>
                <span className={`text-[8px] block mt-1.5 text-right ${isCustomer ? 'text-white/60' : 'text-gray-400'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}

        {/* Typing Loader animation */}
        {isTyping && (
          <div className="flex items-end gap-2 justify-start">
            <div className="w-6 h-6 rounded-full bg-blue-50 text-primary flex items-center justify-center text-[10px] font-bold shrink-0">
              H
            </div>
            <div className="bg-white border border-gray-150 px-3.5 py-3 rounded-2xl rounded-bl-none shadow-xxs flex gap-1">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Message Input form */}
      <form onSubmit={handleSend} className="p-3 border-t border-gray-150 bg-white flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask host about pricing, pickup..."
          className="flex-1 bg-gray-50 border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none px-4 py-2.5 rounded-xl text-xs text-gray-800 transition-all"
        />
        <button
          type="submit"
          className="p-2.5 bg-primary hover:bg-primary-dull text-white rounded-xl shadow-md transition-transform active:scale-95 cursor-pointer focus:outline-none shrink-0"
        >
          <svg className="w-4 h-4 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default ChatWidget;
