import React from 'react';
import { Attack, AttackStats } from '../types/Attack';
import { getAttackColor } from '../utils/animations';
import { BarChart3, PieChart } from 'lucide-react';

interface ChartsProps {
  stats: AttackStats;
}

const Charts: React.FC<ChartsProps> = ({ stats }) => {
  const attackTypes = Object.keys(stats.attacksByType) as Attack['type'][];
  const maxAttacks = Math.max(...Object.values(stats.attacksByType));
  
  const regions = Object.keys(stats.attacksByRegion);
  const maxRegionAttacks = Math.max(...Object.values(stats.attacksByRegion));

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-blue-400" />
        Attack Analytics
      </h3>
      
      {/* Attack Types Distribution */}
      <div className="bg-slate-800 p-4 rounded-lg">
        <h4 className="text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
          <PieChart className="w-4 h-4" />
          Attacks by Type
        </h4>
        <div className="space-y-3">
          {attackTypes.map((type) => {
            const count = stats.attacksByType[type];
            const percentage = maxAttacks ? (count / maxAttacks) * 100 : 0;
            const color = getAttackColor(type);
            
            return (
              <div key={type} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white">{type}</span>
                  <span className="text-sm text-slate-400 font-mono">{count}</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: color,
                      boxShadow: `0 0 8px ${color}40`
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Regional Distribution */}
      <div className="bg-slate-800 p-4 rounded-lg">
        <h4 className="text-sm font-medium text-slate-300 mb-3">
          Top Target Regions
        </h4>
        <div className="space-y-3">
          {regions.slice(0, 5).map((region) => {
            const count = stats.attacksByRegion[region];
            const percentage = maxRegionAttacks ? (count / maxRegionAttacks) * 100 : 0;
            
            return (
              <div key={region} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white">{region}</span>
                  <span className="text-sm text-slate-400 font-mono">{count}</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-cyan-500 h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                      boxShadow: '0 0 8px #06b6d440'
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Charts;