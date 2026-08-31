import React from 'react';
import { Inbox } from 'lucide-react';

const EmptyState = ({ title = 'No Data Found', message = 'There are currently no items to display.', actionButton = null, icon: Icon = Inbox }) => {
  return (
    <div className="bg-white border border-slate-200 border-dashed rounded-2xl p-12 text-center max-w-md mx-auto my-8">
      <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 mb-6">{message}</p>
      {actionButton}
    </div>
  );
};

export default EmptyState;
