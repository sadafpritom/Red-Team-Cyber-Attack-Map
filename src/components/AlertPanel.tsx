import React from 'react';
import { Attack } from '../types/Attack';
import { getSeverityColor } from '../utils/animations';
import { AlertTriangle, Shield, Clock, Target } from 'lucide-react';

interface AlertPanelProps {
  criticalAttacks: Attack[];
}

const AlertPanel: React.FC<AlertPanelProps> = ({ criticalAttacks }) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
        <Shield className="w-5 h-5 text-red-400" />
        Critical Alerts
        {criticalAttacks.length > 0 && (
          <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full animate-pulse">
            {criticalAttacks.length}
          </span>
        )}
      </h3>

      {criticalAttacks.length === 0 ? (
        <div className="bg-slate-800 p-4 rounded-lg text-center">
          <Shield className="w-8 h-8 text-green-400 mx-auto mb-2" />
          <p className="text-green-400 font-medium">All Systems Secure</p>
          <p className="text-slate-400 text-sm">No critical alerts detected</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
          {criticalAttacks.map((attack) => {
            const severityColor = getSeverityColor(attack.severity);
            
            return (
              <div
                key={attack.id}
                className="bg-gradient-to-r from-red-900/20 to-slate-800 p-4 rounded-lg border border-red-500/30 hover:border-red-400/50 transition-colors duration-200"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    <span className="font-semibold text-white">{attack.type} Attack</span>
                    <span 
                      className="px-2 py-1 text-xs rounded-full font-medium animate-pulse"
                      style={{ 
                        backgroundColor: severityColor + '40', 
                        color: severityColor,
                        border: `1px solid ${severityColor}`
                      }}
                    >
                      {attack.severity}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="w-3 h-3" />
                    {formatTime(attack.timestamp)}
                  </div>
                </div>
                
                <p className="text-sm text-slate-300 mb-3">{attack.description}</p>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1">
                    <Target className="w-3 h-3 text-red-400" />
                    <span className="text-slate-400">Target:</span>
                    <span className="text-white font-mono">
                      {attack.target.city}, {attack.target.country}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 justify-end">
                    <span className="text-slate-400">Status:</span>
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
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AlertPanel;