import React from 'react';
import { Home, Database, Bell, Settings, Hexagon } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: <Home size={20} />, label: 'Hives', active: true },
    { icon: <Database size={20} />, label: 'Production', active: false },
    { icon: <Bell size={20} />, label: 'Alerts', active: false },
    { icon: <Settings size={20} />, label: 'Settings', active: false },
  ];

  return (
    <div className="w-64 h-screen bg-canvas border-r border-hairline flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 flex items-center justify-center bg-m-red text-white font-bold rounded-none">
          M
        </div>
        <div className="flex flex-col">
          <span className="text-white font-bold tracking-widest text-sm uppercase">M-Hive</span>
          <span className="text-gray-500 text-[10px] uppercase tracking-tighter">Engineering</span>
        </div>
      </div>
      
      <div className="flex-1 px-4 py-6 flex flex-col gap-2">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`flex items-center gap-4 px-4 py-3 cursor-pointer transition-all duration-200 ${
              item.active 
                ? 'text-white border-b-2 border-white' 
                : 'text-gray-500 hover:text-white hover:bg-surface-card'
            }`}
          >
            {item.icon}
            <span className="text-sm font-bold uppercase tracking-wider">{item.label}</span>
          </div>
        ))}
      </div>
      
      <div className="p-6 border-t border-hairline">
        <div className="flex items-center gap-3 text-gray-500 cursor-pointer hover:text-white transition-colors">
          <div className="w-8 h-8 rounded-full bg-surface-card flex items-center justify-center">
            <Settings size={16} />
          </div>
          <span className="text-xs uppercase font-bold tracking-widest">Support</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
