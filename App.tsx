import React, { useState } from 'react';
import { Header } from './components/Header';
import { Login } from './components/Login';
import { IdeaCard } from './components/IdeaCard';
import { ChatWindow } from './components/ChatWindow';
import { ProfilePage } from './components/ProfilePage';
import { loggedInUser, mockIdeas, mockEvents, mockUsers, mockChats, mockTrainingLessons } from './constants/mockData';
import { translations } from './constants/translations';
import { User, Event, Chat, TrainingLesson, Idea } from './types';
import { TrainingIcon } from './components/IconComponents';

const SidebarLeft: React.FC<{ user: User, language: 'en' | 'ar' }> = ({ user, language }) => {
    const t = translations[language];
    return (
        <aside className="w-1/4 sticky top-20 h-fit hidden lg:block">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="h-20 bg-wameed-red"></div>
                <div className="flex flex-col items-center p-4 -mt-12">
                    <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full border-4 border-white"/>
                    <h3 className="mt-2 font-bold text-lg">{user.name}</h3>
                    <p className="text-sm text-gray-500 text-center">{user.headline}</p>
                </div>
                <div className="border-t p-4">
                    <h4 className="font-semibold text-sm mb-2">{t.specialties}</h4>
                    <div className="flex flex-wrap gap-1">
                        {user.specialties.map(spec => (
                             <span key={spec} className="bg-gray-200 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">{spec}</span>
                        ))}
                    </div>
                </div>
            </div>
        </aside>
    )
}

const SidebarRight: React.FC<{ events: Event[], connections: User[], lessons: TrainingLesson[], language: 'en' | 'ar' }> = ({ events, connections, lessons, language }) => {
    const t = translations[language];
    return (
        <aside className="w-1/4 sticky top-20 h-fit hidden lg:block space-y-4">
             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <h3 className="font-bold mb-3">{t.announcementsEvents}</h3>
                <ul className="space-y-3">
                    {events.map(event => (
                        <li key={event.id}>
                            <p className="font-semibold text-sm text-gray-800">{event.title}</p>
                            <p className="text-xs text-gray-500">{event.organization} &middot; {event.date}</p>
                        </li>
                    ))}
                </ul>
             </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <h3 className="font-bold mb-3">{t.trainingLessons}</h3>
                <ul className="space-y-3">
                    {lessons.map(lesson => (
                        <li key={lesson.id} className="flex items-start space-x-3 rtl:space-x-reverse">
                           <TrainingIcon className="w-6 h-6 text-wameed-red mt-1"/>
                           <div>
                               <p className="font-semibold text-sm text-gray-800">{lesson.title}</p>
                               <p className="text-xs text-gray-500">{lesson.provider} &middot; <span className="font-semibold">{lesson.level}</span></p>
                           </div>
                        </li>
                    ))}
                </ul>
             </div>
             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <h3 className="font-bold mb-3">{t.suggestedConnections}</h3>
                <ul className="space-y-4">
                    {connections.map(user => (
                        <li key={user.id} className="flex items-center space-x-3 rtl:space-x-reverse">
                           <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full"/>
                           <div>
                               <p className="font-semibold text-sm">{user.name}</p>
                               <p className="text-xs text-gray-500">{user.headline}</p>
                           </div>
                        </li>
                    ))}
                </ul>
             </div>
        </aside>
    )
}

const MainFeed: React.FC<{ language: 'en' | 'ar', isLoggedIn: boolean, ideas: Idea[] }> = ({ language, isLoggedIn, ideas }) => {
    const t = translations[language];
    return (
        <main className="w-full lg:w-2/4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
                <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    {isLoggedIn ? (
                        <>
                            <img src={loggedInUser.avatar} alt={loggedInUser.name} className="w-12 h-12 rounded-full"/>
                            <button className="w-full text-left bg-gray-100 rounded-full py-3 px-4 text-gray-500 hover:bg-gray-200">
                                {t.postAnIdea}
                            </button>
                        </>
                    ) : (
                         <div className="w-full text-center p-2">
                            <p className="font-semibold text-gray-700">{t.welcomeBack}</p> 
                        </div>
                    )}
                </div>
            </div>
            <div>
                {ideas.map(idea => <IdeaCard key={idea.id} idea={idea} language={language} isLoggedIn={isLoggedIn}/>)}
            </div>
        </main>
    )
}


const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [language, setLanguage] = useState<'en' | 'ar'>('en');
    const [activeChat, setActiveChat] = useState<Chat | null>(null);
    const [currentView, setCurrentView] = useState<'feed' | 'profile'>('feed');
    const [searchTerm, setSearchTerm] = useState('');

    const handleLogin = (email: string) => {
        setCurrentUser(loggedInUser);
        setCurrentView('feed');
    };
    const handleLogout = () => {
        setCurrentUser(null);
        setCurrentView('feed');
    }
    
    const handleChatIconClick = () => {
        if (!currentUser) return;
        
        if (!activeChat && mockChats.length > 0) {
            setActiveChat(mockChats[0]);
        } else if (activeChat) {
            setActiveChat(null);
        }
    };
    
    const handleUserSelectInChat = (user: User) => {
        const chat = mockChats.find(c => c.user.id === user.id) || null;
        setActiveChat(chat);
    }
    
    const handleUpdateUser = (updatedUser: User) => {
        setCurrentUser(updatedUser);
    }

    const filteredIdeas = mockIdeas.filter(idea => {
        const term = searchTerm.toLowerCase();
        if (!term) return true;
        return (
            idea.title.toLowerCase().includes(term) ||
            idea.description.toLowerCase().includes(term) ||
            idea.category.toLowerCase().includes(term) ||
            idea.author.name.toLowerCase().includes(term) ||
            idea.needs.skills.some(skill => skill.toLowerCase().includes(term))
        );
    });

    const renderMainContent = () => {
        if (currentView === 'profile' && currentUser) {
            return <ProfilePage user={currentUser} onUpdateUser={handleUpdateUser} language={language} />;
        }
        
        // Default to feed view
        return (
            <div className="container mx-auto px-4 md:px-12 py-6 flex space-x-6 rtl:space-x-reverse">
                {currentUser ? (
                    <SidebarLeft user={currentUser} language={language} />
                ) : (
                    <Login onLogin={handleLogin} language={language} />
                )}
                <MainFeed language={language} isLoggedIn={!!currentUser} ideas={filteredIdeas} />
                <SidebarRight events={mockEvents} connections={mockUsers.slice(1)} lessons={mockTrainingLessons} language={language} />
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header 
                user={currentUser} 
                onLogout={handleLogout} 
                language={language} 
                setLanguage={setLanguage} 
                onChatIconClick={handleChatIconClick}
                onHomeClick={() => setCurrentView('feed')}
                onProfileClick={() => setCurrentView('profile')}
                searchTerm={searchTerm}
                onSearch={setSearchTerm}
            />
            {renderMainContent()}
            {activeChat && <ChatWindow language={language} activeChat={activeChat} setActiveChat={setActiveChat} allChats={mockChats} onUserSelect={handleUserSelectInChat} />}
        </div>
    );
};

export default App;