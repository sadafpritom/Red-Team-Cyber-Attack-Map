export function createAttackArc(
  origin: [number, number],
  target: [number, number],
  mapWidth: number,
  mapHeight: number
): string {
  // Convert lat/lng to SVG coordinates
  const originX = ((origin[0] + 180) / 360) * mapWidth;
  const originY = ((90 - origin[1]) / 180) * mapHeight;
  const targetX = ((target[0] + 180) / 360) * mapWidth;
  const targetY = ((90 - target[1]) / 180) * mapHeight;

  // Calculate control point for curved arc
  const midX = (originX + targetX) / 2;
  const midY = Math.min(originY, targetY) - Math.abs(targetX - originX) * 0.3;

  return `M ${originX} ${originY} Q ${midX} ${midY} ${targetX} ${targetY}`;
}

export function getAttackColor(type: string): string {
  const colors = {
    DDoS: '#ef4444',      // Red
    SQLi: '#3b82f6',      // Blue  
    Ransomware: '#f97316', // Orange
    Phishing: '#22c55e'   // Green
  };
  return colors[type as keyof typeof colors] || '#6b7280';
}

export function getSeverityColor(severity: string): string {
  const colors = {
    Low: '#22c55e',       // Green
    Medium: '#f59e0b',    // Yellow
    High: '#ef4444',      // Red
    Critical: '#dc2626'   // Dark Red
  };
  return colors[severity as keyof typeof colors] || '#6b7280';
}