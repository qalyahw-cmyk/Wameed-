import React from 'react';
import { translations } from '../constants/translations';
import { User } from '../types';
import { HomeIcon, NetworkIcon, ChatIcon, NotificationIcon, WameedLogoIcon } from './IconComponents';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
  onChatIconClick: () => void;
  onHomeClick: () => void;
  onProfileClick: () => void;
  searchTerm: string;
  onSearch: (term: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onLogout, language, setLanguage, onChatIconClick, onHomeClick, onProfileClick, searchTerm, onSearch }) => {
  const t = translations[language];

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 px-4 md:px-12">
      <div className="container mx-auto flex items-center justify-between h-16">
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <WameedLogoIcon className="h-10 w-10 text-wameed-red"/>
          <h1 className="text-2xl font-bold text-wameed-red">{t.wameedAI}</h1>
        </div>
        
        <div className="hidden md:block w-1/3">
          <div className="relative">
            <input
              type="search"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => onSearch(e.target.value)}
              className="bg-wameed-gray w-full border-none rounded-md py-2 px-4 focus:ring-2 focus:ring-wameed-blue"
            />
          </div>
        </div>

        <nav className="flex items-center space-x-6 rtl:space-x-reverse">
            <button onClick={onHomeClick} className="flex flex-col items-center text-gray-600 hover:text-wameed-blue">
                <HomeIcon className="h-6 w-6"/>
                <span className="text-xs hidden md:block">{t.home}</span>
            </button>
            <a href="#" className="flex flex-col items-center text-gray-600 hover:text-wameed-blue">
                <NetworkIcon className="h-6 w-6"/>
                <span className="text-xs hidden md:block">{t.network}</span>
            </a>
            <button onClick={onChatIconClick} disabled={!user} className="flex flex-col items-center text-gray-600 hover:text-wameed-blue disabled:text-gray-300 disabled:cursor-not-allowed">
                <ChatIcon className="h-6 w-6"/>
                <span className="text-xs hidden md:block">{t.chat}</span>
            </button>
            <a href="#" className="flex flex-col items-center text-gray-600 hover:text-wameed-blue">
                <NotificationIcon className="h-6 w-6"/>
                <span className="text-xs hidden md:block">{t.notifications}</span>
            </a>

            {user && (
              <>
                <div className="border-l border-gray-300 h-8 mx-2"></div>
                <div className="group relative">
                    <img src={user.avatar} alt="User Avatar" className="h-10 w-10 rounded-full cursor-pointer" />
                    <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 invisible group-hover:visible">
                        <div className="py-1">
                            <button onClick={onProfileClick} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{t.profile}</button>
                            <button onClick={onLogout} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{t.logout}</button>
                        </div>
                    </div>
                </div>
              </>
            )}

            <button onClick={toggleLanguage} className="text-sm font-semibold text-gray-600 hover:text-wameed-blue">
                {language === 'en' ? 'AR' : 'EN'}
            </button>
        </nav>
      </div>
    </header>
  );
};