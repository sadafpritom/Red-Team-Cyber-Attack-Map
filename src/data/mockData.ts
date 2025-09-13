import { Attack } from '../types/Attack';

const countries = [
  { name: 'United States', coordinates: [-95.7129, 37.0902] as [number, number] },
  { name: 'China', coordinates: [104.1954, 35.8617] as [number, number] },
  { name: 'Russia', coordinates: [105.3188, 61.5240] as [number, number] },
  { name: 'Germany', coordinates: [10.4515, 51.1657] as [number, number] },
  { name: 'United Kingdom', coordinates: [-3.4360, 55.3781] as [number, number] },
  { name: 'Japan', coordinates: [138.2529, 36.2048] as [number, number] },
  { name: 'Brazil', coordinates: [-51.9253, -14.2351] as [number, number] },
  { name: 'India', coordinates: [78.9629, 20.5937] as [number, number] },
  { name: 'Australia', coordinates: [133.7751, -25.2744] as [number, number] },
  { name: 'South Korea', coordinates: [127.7669, 35.9078] as [number, number] },
];

const cities = [
  'New York', 'Los Angeles', 'Beijing', 'Shanghai', 'Moscow', 'St. Petersburg',
  'Berlin', 'Munich', 'London', 'Manchester', 'Tokyo', 'Osaka', 'São Paulo',
  'Rio de Janeiro', 'Mumbai', 'Delhi', 'Sydney', 'Melbourne', 'Seoul', 'Busan'
];

const attackTypes: Attack['type'][] = ['DDoS', 'SQLi', 'Ransomware', 'Phishing'];
const severities: Attack['severity'][] = ['Low', 'Medium', 'High', 'Critical'];
const statuses: Attack['status'][] = ['Active', 'Blocked', 'Investigating'];

const descriptions = {
  DDoS: [
    'Volumetric attack targeting web infrastructure',
    'Distributed botnet flooding network resources',
    'Application layer attack overwhelming servers',
    'Protocol attack exploiting TCP/IP vulnerabilities'
  ],
  SQLi: [
    'Database injection targeting user authentication',
    'Blind SQL injection extracting sensitive data',
    'Union-based attack accessing customer records',
    'Time-based injection probing database structure'
  ],
  Ransomware: [
    'File encryption malware deployed via email',
    'Network propagation encrypting shared resources',
    'Double extortion with data theft component',
    'Targeted attack against critical infrastructure'
  ],
  Phishing: [
    'CEO fraud targeting financial department',
    'Credential harvesting via fake login portal',
    'Spear phishing against executive team',
    'Social engineering attack via phone calls'
  ]
};

let attackCounter = 0;

export function generateMockAttack(): Attack {
  const type = attackTypes[Math.floor(Math.random() * attackTypes.length)];
  const severity = severities[Math.floor(Math.random() * severities.length)];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  
  const originCountry = countries[Math.floor(Math.random() * countries.length)];
  const targetCountry = countries[Math.floor(Math.random() * countries.length)];
  
  const originCity = cities[Math.floor(Math.random() * cities.length)];
  const targetCity = cities[Math.floor(Math.random() * cities.length)];
  
  const description = descriptions[type][Math.floor(Math.random() * descriptions[type].length)];

  return {
    id: `attack-${++attackCounter}-${Date.now()}`,
    type,
    severity,
    origin: {
      country: originCountry.name,
      city: originCity,
      coordinates: originCountry.coordinates
    },
    target: {
      country: targetCountry.name,
      city: targetCity,
      coordinates: targetCountry.coordinates
    },
    timestamp: new Date(),
    description,
    status
  };
}

export function generateInitialAttacks(count: number = 20): Attack[] {
  return Array.from({ length: count }, () => generateMockAttack());
}