import React from 'react';
import { Attack } from '../types/Attack';
import { getAttackColor, getSeverityColor } from '../utils/animations';
import { Shield, AlertTriangle, Zap, Mail, Database } from 'lucide-react';

interface AttackFeedProps {
  attacks: Attack[];
}

const AttackFeed: React.FC<AttackFeedProps> = ({ attacks }) => {
  const getAttackIcon = (type: Attack['type']) => {
    const icons = {
      DDoS: Zap,
      SQLi: Database,
      Ransomware: Shield,
      Phishing: Mail
    };
    return icons[type];
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-red-400" />
        Live Attack Feed
      </h3>
      
      <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
        {attacks.slice(0, 50).map((attack) => {
          const Icon = getAttackIcon(attack.type);
          const attackColor = getAttackColor(attack.type);
          const severityColor = getSeverityColor(attack.severity);
          
          return (
            <div
              key={attack.id}
              className="bg-slate-800 p-3 rounded-lg border-l-4 hover:bg-slate-750 transition-colors duration-200"
              style={{ borderLeftColor: attackColor }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2 mb-1">
                  <Icon className="w-4 h-4" style={{ color: attackColor }} />
                  <span className="font-semibold text-white">{attack.type}</span>
                  <span 
                    className="px-2 py-1 text-xs rounded-full font-medium"
                    style={{ 
                      backgroundColor: severityColor + '20', 
                      color: severityColor 
                    }}
                  >
                    {attack.severity}
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  {formatTime(attack.timestamp)}
                </span>
              </div>
              
              <p className="text-sm text-slate-300 mb-2">{attack.description}</p>
              
              <div className="flex justify-between items-center text-xs text-slate-400">
                <span>
                  {attack.origin.city}, {attack.origin.country} → {attack.target.city}, {attack.target.country}
                </span>
                <span 
                  className={`px-2 py-1 rounded-full font-medium ${
                    attack.status === 'Active' 
                      ? 'bg-red-900 text-red-300' 
                      : attack.status === 'Blocked' 
                      ? 'bg-green-900 text-green-300'
                      : 'bg-yellow-900 text-yellow-300'
                  }`}
                >
                  {attack.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AttackFeed;