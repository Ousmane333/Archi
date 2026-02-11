
import React from 'react';
import { Chapter } from '../types';

interface ChapterCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}

export const ChapterCard: React.FC<ChapterCardProps> = ({ title, description, icon, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 transform hover:scale-105 ${
        active 
          ? 'border-blue-500 bg-blue-50 shadow-lg' 
          : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-md'
      }`}
    >
      <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${active ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-slate-500 line-clamp-2">{description}</p>
    </button>
  );
};
