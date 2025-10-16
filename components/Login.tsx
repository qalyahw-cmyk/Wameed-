import React, { useState } from 'react';
import { translations } from '../constants/translations';
import { WameedLogoIcon } from './IconComponents';

interface LoginProps {
  onLogin: (email: string) => void;
  language: 'en' | 'ar';
}

export const Login: React.FC<LoginProps> = ({ onLogin, language }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const t = translations[language];

  const handleLoginClick = () => {
    if (email && password) {
      onLogin(email);
    } else {
        alert('Please fill in both email and password.');
    }
  };

  return (
    <aside className="w-1/4 sticky top-20 h-fit hidden lg:block">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-2">{t.loginToWameed}</h2>
            <p className="text-gray-500 mb-6 text-sm">{t.welcomeBack.replace(" to post your idea.", ".")}</p>
            <div className="space-y-4">
                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1" htmlFor="email-signup">
                        {t.email}
                    </label>
                    <input
                        id="email-signup"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-wameed-red focus:border-wameed-red"
                        required
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1" htmlFor="password-signup">
                        {t.password}
                    </label>
                    <input
                        id="password-signup"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-wameed-red focus:border-wameed-red"
                        required
                    />
                </div>
                <button
                    type="button"
                    onClick={handleLoginClick}
                    className="w-full bg-wameed-red text-white py-2 px-4 rounded-md hover:bg-wameed-red-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-wameed-red font-bold"
                >
                    {t.login}
                </button>
            </div>
        </div>
    </aside>
  );
};