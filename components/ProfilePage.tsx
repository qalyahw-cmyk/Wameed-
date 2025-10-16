import React, { useState } from 'react';
import { User } from '../types';
import { translations } from '../constants/translations';

interface ProfilePageProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  language: 'en' | 'ar';
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, onUpdateUser, language }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<User>(user);
  const [newSkill, setNewSkill] = useState('');
  const t = translations[language];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddSkill = () => {
    const trimmedSkill = newSkill.trim();
    if (trimmedSkill && !formData.specialties.includes(trimmedSkill)) {
      setFormData(prev => ({
        ...prev,
        specialties: [...prev.specialties, trimmedSkill]
      }));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      specialties: prev.specialties.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSkillInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleSave = () => {
    onUpdateUser(formData);
    setIsEditing(false);
  };

  return (
    <main className="w-full lg:w-3/4 mx-auto p-4 md:p-6">
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
        <div className="h-40 bg-wameed-red relative">
            <div className="absolute bottom-0 left-6 rtl:left-auto rtl:right-6 transform translate-y-1/2">
                <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full border-4 border-white shadow-md"/>
            </div>
        </div>
        
        <div className="pt-20 pb-6 px-6">
          <div className="flex justify-between items-start">
            {!isEditing ? (
              <div>
                <h2 className="text-3xl font-bold text-gray-800">{user.name}</h2>
                <p className="text-gray-600 mt-1">{user.headline}</p>
                <p className="text-gray-500 mt-4">{user.bio}</p>
              </div>
            ) : (
              <div className="w-full">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700">{t.name}</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-wameed-red focus:border-wameed-red"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700">{t.headline}</label>
                  <input
                    type="text"
                    name="headline"
                    value={formData.headline}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-wameed-red focus:border-wameed-red"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700">{t.bio}</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows={4}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-wameed-red focus:border-wameed-red"
                  />
                </div>
              </div>
            )}

            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-wameed-red text-white py-2 px-4 rounded-md hover:bg-wameed-red-dark font-semibold"
              >
                {t.editProfile}
              </button>
            ) : (
                <div className='flex flex-col space-y-2'>
                    <button
                        onClick={handleSave}
                        className="bg-wameed-blue text-white py-2 px-4 rounded-md hover:bg-blue-700 font-semibold"
                    >
                        {t.saveChanges}
                    </button>
                    <button
                        onClick={() => {setIsEditing(false); setFormData(user);}}
                        className="bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 font-semibold"
                    >
                        Cancel
                    </button>
                </div>
            )}
          </div>

          <div className="border-t mt-6 pt-6">
            <h4 className="font-bold text-lg text-gray-800 mb-3">{t.specialties}</h4>
            {!isEditing ? (
              <div className="flex flex-wrap gap-2">
                {user.specialties.map(spec => (
                  <span key={spec} className="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-1 rounded-full">{spec}</span>
                ))}
              </div>
            ) : (
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {formData.specialties.map(spec => (
                      <span key={spec} className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium ps-3 pe-2 py-1 rounded-full">
                        {spec}
                        <button
                          onClick={() => handleRemoveSkill(spec)}
                          className="ms-2 text-blue-600 hover:text-blue-800 text-lg leading-none"
                          aria-label={`Remove ${spec}`}
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={handleSkillInputKeyDown}
                      placeholder={t.addNewSkill}
                      className="flex-grow mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-wameed-red focus:border-wameed-red"
                    />
                    <button
                      type="button"
                      onClick={handleAddSkill}
                      className="bg-wameed-blue text-white py-2 px-4 rounded-md hover:bg-blue-700 font-semibold"
                    >
                      {t.add}
                    </button>
                  </div>
                </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};