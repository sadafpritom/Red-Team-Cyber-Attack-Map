import React, { useState, useEffect, useCallback } from 'react';
import { Attack, AttackStats } from './types/Attack';
import { generateMockAttack, generateInitialAttacks } from './data/mockData';
import WorldMap from './components/WorldMap';
import AttackArc from './components/AttackArc';
import Sidebar from './components/Sidebar';
import { Shield, Zap } from 'lucide-react';

function App() {
  const [attacks, setAttacks] = useState<Attack[]>([]);
  const [activeArcs, setActiveArcs] = useState<Attack[]>([]);
  const [stats, setStats] = useState<AttackStats>({
    totalAttacks: 0,
    attacksByType: { DDoS: 0, SQLi: 0, Ransomware: 0, Phishing: 0 },
    attacksByRegion: {},
    criticalAlerts: 0
  });

  // Initialize with some attacks
  useEffect(() => {
    const initialAttacks = generateInitialAttacks(20);
    setAttacks(initialAttacks);
    updateStats(initialAttacks);
  }, []);

  // Generate new attacks periodically
  useEffect(() => {
    const interval = setInterval(() => {
      const newAttack = generateMockAttack();
      setAttacks(prev => [newAttack, ...prev]);
      setActiveArcs(prev => [...prev, newAttack]);
      updateStats([newAttack, ...attacks]);
    }, 2000 + Math.random() * 3000); // Random interval between 2-5 seconds

    return () => clearInterval(interval);
  }, [attacks]);

  const updateStats = (attackList: Attack[]) => {
    const newStats: AttackStats = {
      totalAttacks: attackList.length,
      attacksByType: { DDoS: 0, SQLi: 0, Ransomware: 0, Phishing: 0 },
      attacksByRegion: {},
      criticalAlerts: 0
    };

    attackList.forEach(attack => {
      // Count by type
      newStats.attacksByType[attack.type]++;
      
      // Count by region
      const region = attack.target.country;
      newStats.attacksByRegion[region] = (newStats.attacksByRegion[region] || 0) + 1;
      
      // Count critical alerts
      if (attack.severity === 'Critical' || attack.severity === 'High') {
        newStats.criticalAlerts++;
      }
    });

    setStats(newStats);
  };

  const handleArcComplete = useCallback((attackId: string) => {
    setActiveArcs(prev => prev.filter(arc => arc.id !== attackId));
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-600 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Red Team Cyber Attack Map</h1>
              <p className="text-sm text-slate-400">Real-time threat intelligence monitoring</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-300">Live Monitoring</span>
            </div>
            <div className="text-sm text-slate-400 font-mono">
              {new Date().toLocaleString()}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Map Container */}
        <div className="flex-1 p-6">
          <div className="h-full relative">
            <WorldMap>
              {/* Render active attack arcs */}
              {activeArcs.map((attack) => (
                <AttackArc
                  key={attack.id}
                  attack={attack}
                  mapWidth={1000}
                  mapHeight={500}
                  onAnimationComplete={() => handleArcComplete(attack.id)}
                />
              ))}
            </WorldMap>
            
            {/* Map Legend */}
            <div className="absolute bottom-4 left-4 bg-slate-800/90 p-4 rounded-lg backdrop-blur-sm">
              <h4 className="text-sm font-semibold text-white mb-2">Attack Types</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-slate-300">DDoS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-slate-300">SQL Injection</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-slate-300">Ransomware</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-slate-300">Phishing</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <Sidebar attacks={attacks} stats={stats} />
      </div>

      {/* Custom CSS for animations */}
      <style jsx global>{`
        @keyframes dash {
          to { stroke-dashoffset: -10; }
        }
        
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        
        .scrollbar-thumb-slate-600::-webkit-scrollbar-thumb {
          background-color: #475569;
          border-radius: 2px;
        }
        
        .scrollbar-track-slate-800::-webkit-scrollbar-track {
          background-color: #1e293b;
        }
      `}</style>
    </div>
  );
}

export default App;