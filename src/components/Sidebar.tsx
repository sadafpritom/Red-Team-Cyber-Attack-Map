import React from 'react';
import { Attack, AttackStats } from '../types/Attack';
import AttackFeed from './AttackFeed';
import Charts from './Charts';
import AlertPanel from './AlertPanel';
import { Activity, Globe, Shield } from 'lucide-react';

interface SidebarProps {
  attacks: Attack[];
  stats: AttackStats;
}

const Sidebar: React.FC<SidebarProps> = ({ attacks, stats }) => {
  const criticalAttacks = attacks.filter(attack => 
    attack.severity === 'Critical' || attack.severity === 'High'
  );

  return (
    <div className="w-96 bg-slate-900 border-l border-slate-700 p-6 overflow-y-auto">
      {/* Header Stats */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Globe className="w-6 h-6 text-cyan-400" />
          Cyber Threat Monitor
        </h2>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-800 p-3 rounded-lg">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-slate-400">Total Attacks</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.totalAttacks}</p>
          </div>
          
          <div className="bg-slate-800 p-3 rounded-lg">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-red-400" />
              <span className="text-sm text-slate-400">Critical Alerts</span>
            </div>
            <p className="text-2xl font-bold text-red-400">{stats.criticalAlerts}</p>
          </div>
        </div>
      </div>

      {/* Critical Alerts */}
      <div className="mb-6">
        <AlertPanel criticalAttacks={criticalAttacks} />
      </div>

      {/* Charts */}
      <div className="mb-6">
        <Charts stats={stats} />
      </div>

      {/* Attack Feed */}
      <AttackFeed attacks={attacks} />
    </div>
  );
};

export default Sidebar;