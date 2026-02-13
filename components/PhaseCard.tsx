
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface PhaseCardProps {
  title: string;
  length: string;
  goal: string;
  icon: React.ReactNode;
  items: string[];
}

export const PhaseCard: React.FC<PhaseCardProps> = ({ title, length, goal, icon, items }) => {
  return (
    <div className="glass-card rounded-2xl p-6 border border-zinc-800 hover:border-red-600/50 transition-all group">
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-red-600/10 rounded-xl text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
          {icon}
        </div>
        <div className="text-right">
          <div className="text-sm font-bold text-red-600 uppercase tracking-tighter">{length}</div>
          <div className="text-xs text-zinc-500 font-medium">Duration</div>
        </div>
      </div>
      
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <div className="text-sm text-zinc-500 mb-6 flex items-center gap-1.5">
        <span className="w-1 h-1 rounded-full bg-red-600"></span>
        Goal: <span className="text-zinc-300 font-semibold">{goal}</span>
      </div>

      <ul className="space-y-4">
        {items.map((item, idx) => (
          <li key={idx} className="flex gap-3 text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">
            <CheckCircle2 className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
