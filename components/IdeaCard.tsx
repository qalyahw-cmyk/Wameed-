import React, { useState } from 'react';
import { Idea, AI_Match } from '../types';
import { translations } from '../constants/translations';
import { LightbulbIcon, SparklesIcon, SpinnerIcon } from './IconComponents';
import { findMatches } from '../services/geminiService';

interface IdeaCardProps {
  idea: Idea;
  language: 'en' | 'ar';
  isLoggedIn: boolean;
}

const AIMatchesModal: React.FC<{matches: AI_Match[], language: 'en'|'ar', onClose: () => void}> = ({ matches, language, onClose }) => {
    const t = translations[language];
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-6 relative animate-fade-in-up">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl leading-none" aria-label="Close">&times;</button>
                <div className="flex items-center mb-4">
                    <SparklesIcon className="w-8 h-8 text-wameed-red me-3"/>
                    <h3 className="text-2xl font-bold text-gray-800">{t.aiMatchesFound}</h3>
                </div>
                <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                    {matches.map((match, index) => (
                        <div key={index} className="bg-red-50 p-4 rounded-lg border border-wameed-red/20">
                            <p className="font-bold text-gray-900">{match.name}</p>
                            <p className="text-sm text-wameed-red font-semibold">{match.headline}</p>
                            <p className="mt-2 text-sm text-gray-600"><span className="font-semibold">{t.matchReason}:</span> {match.matchReason}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};


export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, language, isLoggedIn }) => {
  const t = translations[language];
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [matches, setMatches] = useState<AI_Match[] | null>(null);

  const handleFindMatches = async () => {
    setLoadingMatches(true);
    setMatches(null);
    const ideaNeedsString = `Skills: ${idea.needs.skills.join(', ')}. Funding: ${idea.needs.funding || 'N/A'}. Resources: ${idea.needs.resources?.join(', ') || 'N/A'}`;
    const foundMatches = await findMatches(idea.title, idea.description, ideaNeedsString);
    setMatches(foundMatches);
    setLoadingMatches(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 mb-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start space-x-3 rtl:space-x-reverse">
        <img src={idea.author.avatar} alt={idea.author.name} className="w-12 h-12 rounded-full" />
        <div>
          <p className="font-bold text-gray-800">{idea.author.name}</p>
          <p className="text-xs text-gray-500">{idea.author.headline}</p>
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-bold text-gray-900 flex items-center">
            <LightbulbIcon className="w-5 h-5 me-2 text-yellow-500"/>
            {idea.title}
        </h3>
        <span className="text-xs font-semibold bg-red-100 text-wameed-red py-1 px-2 rounded-full">{idea.category}</span>
        <p className="text-gray-700 mt-2">{idea.description}</p>
      </div>
      <div className="mt-4 bg-gray-50 p-4 rounded-lg">
        <h4 className="font-bold text-sm text-gray-800">{t.seeking}:</h4>
        <div className="flex flex-wrap gap-2 mt-2">
            {idea.needs.skills.map(skill => <span key={skill} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{skill}</span>)}
        </div>
        {idea.needs.funding && <p className="text-sm text-gray-600 mt-2"><strong>{t.funding}:</strong> {idea.needs.funding}</p>}
        {idea.needs.resources && <p className="text-sm text-gray-600 mt-1"><strong>{t.resources}:</strong> {idea.needs.resources.join(', ')}</p>}
        {idea.equity && <p className="text-sm text-gray-600 mt-1"><strong>{t.equity}:</strong> {idea.equity}</p>}
      </div>
      <div className="mt-4 pt-3 border-t flex items-center justify-between space-x-4 rtl:space-x-reverse">
        <button disabled={!isLoggedIn} className="text-sm font-semibold text-gray-600 hover:bg-gray-100 py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed">{t.showInterest}</button>
        <button disabled={!isLoggedIn} className="text-sm font-semibold text-gray-600 hover:bg-gray-100 py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed">{t.message}</button>
        <button
            onClick={handleFindMatches}
            disabled={!isLoggedIn || loadingMatches}
            className="flex-1 text-sm font-bold text-white bg-wameed-red hover:bg-wameed-red-dark py-2 px-4 rounded-full flex items-center justify-center transition-all duration-300 disabled:bg-red-300 disabled:cursor-not-allowed"
        >
            {loadingMatches ? (
                <SpinnerIcon className="w-5 h-5 me-2"/>
            ) : (
                <SparklesIcon className="w-5 h-5 me-2"/>
            )}
            {loadingMatches ? t.findingMatches : t.findAIMatches}
        </button>
      </div>

      {matches && <AIMatchesModal matches={matches} language={language} onClose={() => setMatches(null)} />}
    </div>
  );
};