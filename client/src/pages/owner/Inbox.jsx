import React, { useContext, useState, useEffect, useRef } from 'react';
import { AppContext } from '../../context/AppContext';

const Inbox = () => {
  const { chats, sendMessage, user } = useContext(AppContext);
  const [activeChatId, setActiveChatId] = useState(null);
  const [replyText, setReplyText] = useState('');
  const chatEndRef = useRef(null);

  // Filter conversations for listings owned by this owner
  const ownerChats = chats.filter(c => String(c.ownerId) === String(user?._id));
  const activeChat = ownerChats.find(c => c.id === activeChatId);

  // Scroll active chat thread to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages]);

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim() || !activeChatId) return;

    sendMessage(activeChatId, replyText, 'owner');
    setReplyText('');
  };

  return (
    <div className="bg-white border border-gray-150 rounded-2xl shadow-sm h-[75vh] flex overflow-hidden select-none font-sans animate-fadeIn">
      
      {/* Left Sidebar: Conversational List */}
      <div className="w-80 border-r border-gray-150 flex flex-col shrink-0">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="font-bold text-gray-800 text-sm">Active Conversations</h3>
          <p className="text-[10px] text-gray-400 mt-0.5">Direct chat logs with customer renters</p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
          {ownerChats.length > 0 ? (
            ownerChats.map((chat) => {
              const lastMsg = chat.messages[chat.messages.length - 1];
              const isSelected = chat.id === activeChatId;

              return (
                <div
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={`p-4 cursor-pointer transition-colors flex gap-3 items-center ${
                    isSelected ? 'bg-blue-50/50 border-l-4 border-primary pl-3' : 'hover:bg-gray-50/30'
                  }`}
                >
                  <img 
                    src={chat.carImage} 
                    alt="" 
                    className="w-12 h-8 rounded object-cover border border-gray-100 shrink-0" 
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1.5">
                      <p className="text-xs font-bold text-gray-800 truncate">{chat.customerName}</p>
                      <span className="text-[8px] text-gray-400 shrink-0">
                        {lastMsg ? new Date(lastMsg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500 truncate mt-1 leading-none">
                      Re: {chat.carBrand} {chat.carModel}
                    </p>
                    <p className="text-[10px] text-gray-400 truncate mt-2">
                      {lastMsg ? `${lastMsg.sender === 'owner' ? 'You: ' : ''}${lastMsg.text}` : 'No messages'}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-gray-400">
              <svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-xs font-medium text-gray-500">No active chats found</p>
              <p className="text-[10px] text-gray-450 mt-0.5">When renters write, logs show up here.</p>
            </div>
          )}
        </div>
      </div>

      {/* Right Pane: Message Area */}
      <div className="flex-1 flex flex-col bg-gray-50/20">
        {activeChat ? (
          <>
            {/* Header info */}
            <div className="p-4 bg-white border-b border-gray-150 flex items-center justify-between shrink-0">
              <div>
                <h4 className="font-bold text-gray-800 text-sm">{activeChat.customerName}</h4>
                <p className="text-[10px] text-gray-400 mt-0.5 capitalize">
                  Vehicle Inquiry: {activeChat.carBrand} {activeChat.carModel}
                </p>
              </div>
              <img 
                src={activeChat.carImage} 
                className="w-12 h-8 rounded object-cover border border-gray-100" 
                alt="" 
              />
            </div>

            {/* Message streams */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {activeChat.messages.map((msg, i) => {
                const isOwner = msg.sender === 'owner';
                return (
                  <div 
                    key={i} 
                    className={`flex items-end gap-2.5 ${isOwner ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isOwner && (
                      <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold shrink-0">
                        C
                      </div>
                    )}
                    <div 
                      className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed shadow-xxs ${
                        isOwner 
                          ? 'bg-primary text-white rounded-br-none' 
                          : 'bg-white border border-gray-150 text-gray-800 rounded-bl-none'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <span className={`text-[8px] block mt-1.5 text-right ${isOwner ? 'text-white/60' : 'text-gray-400'}`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendReply} className="p-4 border-t border-gray-150 bg-white flex gap-3 shrink-0">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={`Send message to ${activeChat.customerName}...`}
                className="flex-1 bg-gray-50 border border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none px-4 py-3 rounded-xl text-xs text-gray-800 transition-all font-medium"
              />
              <button
                type="submit"
                className="px-5 bg-primary hover:bg-primary-dull text-white rounded-xl shadow-md transition-all font-semibold text-xs cursor-pointer focus:outline-none flex items-center justify-center gap-1.5"
              >
                <span>Send</span>
                <svg className="w-3.5 h-3.5 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <svg className="w-14 h-14 text-gray-200 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <h4 className="text-sm font-bold text-gray-500">Inbox Idle</h4>
            <p className="text-xs text-gray-400 max-w-xs mt-1 leading-normal">Select a customer thread from the left menu to read messages and send responses.</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default Inbox;
