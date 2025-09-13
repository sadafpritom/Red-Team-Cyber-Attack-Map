export interface Attack {
  id: string;
  type: 'DDoS' | 'SQLi' | 'Ransomware' | 'Phishing';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  origin: {
    country: string;
    city: string;
    coordinates: [number, number]; // [longitude, latitude]
  };
  target: {
    country: string;
    city: string;
    coordinates: [number, number];
  };
  timestamp: Date;
  description: string;
  status: 'Active' | 'Blocked' | 'Investigating';
}

export interface AttackStats {
  totalAttacks: number;
  attacksByType: Record<Attack['type'], number>;
  attacksByRegion: Record<string, number>;
  criticalAlerts: number;
}