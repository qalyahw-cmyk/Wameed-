import React from 'react';
import { Chat, ChatMessage, User } from '../types';
import { translations } from '../constants/translations';
import { SendIcon } from './IconComponents';

interface ChatWindowProps {
    language: 'en' | 'ar';
    activeChat: Chat | null;
    setActiveChat: (chat: Chat | null) => void;
    allChats: Chat[];
    onUserSelect: (user: User) => void;
}

const ChatMessageBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isUser = message.sender === 'user';
  return (
    <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`px-4 py-2 rounded-xl max-w-xs lg:max-w-md ${isUser ? 'bg-wameed-red text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
        <p className="text-sm">{message.text}</p>
        <p className={`text-xs mt-1 ${isUser ? 'text-red-200' : 'text-gray-500'} text-right`}>{message.timestamp}</p>
      </div>
    </div>
  );
};

const ChatSidebar: React.FC<{chats: Chat[], onUserSelect: (user: User) => void, activeChatUserId?: number}> = ({chats, onUserSelect, activeChatUserId}) => {
    return (
        <div className="w-1/3 border-e border-gray-200 flex flex-col">
            {chats.map(chat => (
                <button 
                    key={chat.id} 
                    onClick={() => onUserSelect(chat.user)} 
                    className={`flex items-center gap-3 p-3 text-left hover:bg-gray-100 ${activeChatUserId === chat.user.id ? 'bg-red-50' : ''}`}
                >
                    <img src={chat.user.avatar} alt={chat.user.name} className="w-12 h-12 rounded-full"/>
                    <div>
                        <p className="font-semibold text-gray-800">{chat.user.name}</p>
                        <p className="text-sm text-gray-500 truncate">{chat.messages.slice(-1)[0].text}</p>
                    </div>
                </button>
            ))}
        </div>
    );
};


export const ChatWindow: React.FC<ChatWindowProps> = ({ language, activeChat, setActiveChat, allChats, onUserSelect }) => {
    const t = translations[language];

    if (!activeChat) {
        return null;
    }

    const handleSelectUser = (user: User) => {
        const chat = allChats.find(c => c.user.id === user.id) || null;
        setActiveChat(chat);
    }
    
    return (
        <div className="fixed bottom-0 right-4 rtl:right-auto rtl:left-4 h-[60vh] w-[90vw] md:w-[50vw] lg:w-[40vw] bg-white rounded-t-lg shadow-2xl flex flex-col z-50 animate-fade-in-up">
            <header className="flex items-center justify-between p-3 border-b bg-gray-50 rounded-t-lg">
                <div className="flex items-center gap-3">
                   <h3 className="font-bold text-gray-800">{t.conversations}</h3>
                </div>
                <button onClick={() => setActiveChat(null)} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
            </header>
            <div className="flex flex-1 overflow-hidden">
                <ChatSidebar chats={allChats} onUserSelect={handleSelectUser} activeChatUserId={activeChat.user.id} />
                <div className="w-2/3 flex flex-col">
                     <header className="p-3 border-b flex items-center gap-3">
                        <img src={activeChat.user.avatar} alt={activeChat.user.name} className="w-10 h-10 rounded-full"/>
                        <div>
                            <p className="font-bold text-gray-800">{activeChat.user.name}</p>
                            <p className="text-xs text-gray-500">{activeChat.user.headline}</p>
                        </div>
                    </header>
                    <main className="flex-1 p-4 space-y-4 overflow-y-auto bg-gray-100">
                        {activeChat.messages.map(msg => <ChatMessageBubble key={msg.id} message={msg} />)}
                    </main>
                    <footer className="p-3 border-t bg-white">
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                placeholder={t.typeMessage}
                                className="flex-1 bg-gray-100 border-none rounded-full py-2 px-4 focus:ring-2 focus:ring-wameed-red"
                            />
                            <button className="bg-wameed-red text-white rounded-full p-2 hover:bg-wameed-red-dark">
                                <SendIcon className="w-6 h-6"/>
                            </button>
                        </div>
                    </footer>
                </div>
            </div>
        </div>
    );
};