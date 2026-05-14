import React from 'react';

interface StatCardProps {
  label: string;
  value: string;
  subValue?: string;
  color?: string;
}

const StatCard = ({ label, value, subValue, color = 'white' }: StatCardProps) => {
  return (
    <div className="bg-surface-soft border border-hairline p-6 flex flex-col gap-2 relative overflow-hidden group hover:border-gray-500 transition-colors">
      <div className="flex justify-between items-start z-10">
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{label}</span>
      </div>
      <div className="flex items-baseline gap-2 z-10">
        <span className={`text-4xl font-bold uppercase tracking-tighter text-${color}`}>{value}</span>
        {subValue && <span className="text-xs text-gray-500 font-bold uppercase">{subValue}</span>}
      </div>
      <div className="m-stripe absolute bottom-0 left-0 w-full opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};

export default StatCard;
