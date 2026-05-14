import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import StatCard from '@/components/StatCard';
import HiveCard from '@/components/HiveCard';
import { Activity, Zap, Shield, AlertTriangle } from 'lucide-react';

export default function Home() {
  const hives = [
    { name: 'M-UNIT ALPHA', location: 'NORTH SECTOR', status: 'OPTIMAL' as const, production: '14.2 KG/H' },
    { name: 'M-UNIT BETA', location: 'URBAN GRID', status: 'WARNING' as const, production: '8.5 KG/H' },
    { name: 'M-UNIT GAMMA', location: 'MOUNTAIN RANGE', status: 'OPTIMAL' as const, production: '12.8 KG/H' },
  ];

  return (
    <div className="flex h-screen bg-background text-white overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col overflow-y-auto">
        <Header />
        
        <div className="p-8 flex flex-col gap-8">
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h1 className="text-4xl font-bold uppercase tracking-tighter">Fleet Overview</h1>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">System Online</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="HIVE VITALITY" value="98%" subValue="+2.1%" />
              <StatCard label="PRODUCTION TELEMETRY" value="35.5" subValue="KG/DAY" />
              <StatCard label="QUEEN STATUS" value="ACTIVE" subValue="ALPHA" color="m-blue-light" />
              <StatCard label="CRITICAL ALERTS" value="02" subValue="PENDING" color="m-red" />
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <div className="flex items-center gap-4">
                <h2 className="text-xl font-bold uppercase tracking-wider">Hive Units</h2>
                <div className="px-2 py-1 bg-surface-card text-[10px] font-bold tracking-widest text-gray-500">
                  TOTAL: 12
                </div>
              </div>
              <button className="text-xs font-bold text-m-blue-light uppercase tracking-widest hover:text-white transition-colors">
                View All Units →
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hives.map((hive, index) => (
                <HiveCard key={index} {...hive} />
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-surface-soft border border-hairline p-8 flex flex-col gap-6">
              <h3 className="text-lg font-bold uppercase tracking-widest flex items-center gap-3">
                <Activity size={20} className="text-m-blue-light" />
                Production Analytics
              </h3>
              <div className="h-64 flex items-end gap-2 px-2">
                {[40, 70, 45, 90, 65, 80, 50, 75, 40, 95, 60, 85].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col gap-2 items-center">
                    <div 
                      className="w-full bg-surface-card group relative" 
                      style={{ height: `${val}%` }}
                    >
                      <div className="absolute inset-0 bg-m-blue-light opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="text-[8px] text-gray-700 font-bold">{i + 1}H</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface-soft border border-hairline p-8 flex flex-col gap-6">
              <h3 className="text-lg font-bold uppercase tracking-widest flex items-center gap-3">
                <AlertTriangle size={20} className="text-m-red" />
                System Alerts
              </h3>
              <div className="flex flex-col gap-4">
                {[
                  { msg: 'Acoustic anomaly detected in Unit Beta', time: '12M AGO', type: 'WARNING' },
                  { msg: 'Thermal shielding optimization required', time: '45M AGO', type: 'INFO' },
                  { msg: 'Pesticide detection sensor calibrated', time: '2H AGO', type: 'SUCCESS' },
                ].map((alert, i) => (
                  <div key={i} className="p-4 border border-hairline bg-canvas flex items-center justify-between group hover:border-gray-500 transition-colors">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-white uppercase">{alert.msg}</span>
                      <span className="text-[10px] text-gray-700 font-bold uppercase tracking-widest">{alert.time}</span>
                    </div>
                    <div className={`w-1 h-8 ${alert.type === 'WARNING' ? 'bg-m-red' : alert.type === 'INFO' ? 'bg-m-blue-light' : 'bg-green-500'}`} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
        
        <footer className="p-8 border-t border-hairline flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-bold text-gray-700 uppercase tracking-widest">
          <span>© 2024 M-HIVE ENGINEERING. INDUSTRIAL PRECISION BEEKEEPING.</span>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Technical Support</span>
            <span className="hover:text-white cursor-pointer transition-colors">Fleet Protocol</span>
            <span className="hover:text-white cursor-pointer transition-colors">M-Power v4.2</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
