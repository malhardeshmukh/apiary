import React from 'react';
import { Search, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="h-16 border-b border-hairline bg-background flex items-center justify-between px-8">
      <div className="flex items-center gap-4 flex-1">
        <Search size={18} className="text-gray-500" />
        <input 
          type="text" 
          placeholder="SEARCH FLEET..." 
          className="bg-transparent border-none outline-none text-white text-xs font-bold tracking-widest w-64 placeholder:text-gray-700"
        />
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Operator</span>
          <span className="text-sm text-white font-bold uppercase tracking-wider">M. Deshmukh</span>
        </div>
        <div className="w-10 h-10 bg-surface-card border border-hairline flex items-center justify-center cursor-pointer hover:border-white transition-colors">
          <User size={20} />
        </div>
      </div>
    </header>
  );
};

export default Header;
