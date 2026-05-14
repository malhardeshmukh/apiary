import React from 'react';
import { ArrowRight, Zap, Thermometer, Droplets } from 'lucide-react';

interface HiveCardProps {
  name: string;
  location: string;
  status: 'OPTIMAL' | 'WARNING' | 'CRITICAL';
  production: string;
}

const HiveCard = ({ name, location, status, production }: HiveCardProps) => {
  const statusColors = {
    OPTIMAL: 'text-m-blue-light',
    WARNING: 'text-yellow-500',
    CRITICAL: 'text-m-red'
  };

  return (
    <div className="bg-canvas border border-hairline group hover:border-white transition-all duration-300">
      <div className="h-40 bg-surface-card overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-canvas to-transparent z-10" />
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full animate-pulse ${status === 'OPTIMAL' ? 'bg-m-blue-light' : status === 'WARNING' ? 'bg-yellow-500' : 'bg-m-red'}`} />
          <span className="text-[10px] font-bold text-white uppercase tracking-widest">{status}</span>
        </div>
        <div className="absolute bottom-4 left-4 z-20">
          <h3 className="text-xl font-bold uppercase tracking-tighter text-white">{name}</h3>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{location}</p>
        </div>
      </div>
      
      <div className="p-6 flex flex-col gap-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col gap-1">
            <Thermometer size={14} className="text-gray-500" />
            <span className="text-xs font-bold text-white uppercase">34.2°C</span>
          </div>
          <div className="flex flex-col gap-1">
            <Droplets size={14} className="text-gray-500" />
            <span className="text-xs font-bold text-white uppercase">62%</span>
          </div>
          <div className="flex flex-col gap-1">
            <Zap size={14} className="text-gray-500" />
            <span className="text-xs font-bold text-white uppercase">{production}</span>
          </div>
        </div>
        
        <button className="w-full py-4 border border-hairline flex items-center justify-center gap-3 group-hover:bg-white group-hover:text-black transition-all duration-300">
          <span className="text-xs font-bold uppercase tracking-widest">View Telemetry</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default HiveCard;
