import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAppContent } from '../hooks/useAppContent';

export const RidesInfo: React.FC = () => {
  const navigate = useNavigate();
  const c = useAppContent('clientRides');
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="bg-white dark:bg-gray-900 p-4 pt-12 flex items-center space-x-4 border-b border-gray-200 dark:border-gray-800">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <ArrowLeft size={20} className="text-gray-700 dark:text-gray-300" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{c.infoTitle}</h1>
      </div>
      <div className="p-4 space-y-4">
        {c.infoBlocks.map((b, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl p-4">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-1">{b.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line">{b.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
