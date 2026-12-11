import React from 'react';
import { BarChart3 } from 'lucide-react';

const StatCard = ({ text, number, description, icon: Icon = BarChart3  , onClick}) => {

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-200 flex items-start justify-between"
    

    onClick={onClick}
    >
      <div>
        <p className="text-sm font-medium text-slate-500">
          {text}
        </p>
        <h3 className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight">
          {number}
        </h3>
        {description && (
          <p className="mt-2 text-xs font-medium text-slate-400">
            {description}
          </p>
        )}
      </div>

      <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
        <Icon className="h-5 w-5" />
      </div>
    </div>
  );
};

export default StatCard;