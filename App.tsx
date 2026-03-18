import React, { useState } from 'react';
import { RiskHotspot } from '../types';

interface Center {
  id: string;
  name: string;
  x: number;
  y: number;
  type: 'sea' | 'air' | 'land' | 'passenger';
}

const centers: Center[] = [
  // Maritime
  { id: 'jebel-ali', name: 'ميناء جبل علي', x: 80, y: 220, type: 'sea' },
  { id: 'port-rashid', name: 'ميناء راشد', x: 200, y: 120, type: 'sea' },
  { id: 'hamriya', name: 'ميناء الحمرية', x: 240, y: 90, type: 'sea' },
  { id: 'khor', name: 'الخور ومرفأ ديرة', x: 220, y: 105, type: 'sea' },
  { id: 'logistics', name: 'مدينة دبي اللوجستية', x: 70, y: 240, type: 'sea' },
  
  // Air
  { id: 'cargo-village', name: 'قرية الشحن', x: 260, y: 110, type: 'air' },
  { id: 'dwc-cargo', name: 'شحن آل مكتوم', x: 90, y: 260, type: 'air' },
  { id: 'dafz', name: 'المنطقة الحرة بالمطار', x: 270, y: 95, type: 'air' },
  { id: 'dmcc', name: 'دبي للسلع المتعددة', x: 130, y: 180, type: 'air' },
  
  // Passengers
  { id: 't1', name: 'مبنى 1', x: 280, y: 105, type: 'passenger' },
  { id: 't2', name: 'مبنى 2', x: 290, y: 95, type: 'passenger' },
  { id: 't3', name: 'مبنى 3', x: 285, y: 100, type: 'passenger' },
  { id: 'dwc-pax', name: 'مسافري آل مكتوم', x: 100, y: 270, type: 'passenger' },
  
  // Land
  { id: 'ducamz', name: 'دوكامز', x: 250, y: 140, type: 'land' },
  { id: 'dry-port', name: 'الميناء الجاف', x: 230, y: 150, type: 'land' },
  { id: 'hatta', name: 'مركز حتا', x: 360, y: 220, type: 'land' },
];

export const DubaiMap: React.FC<{ activePort?: string, hotspots?: RiskHotspot[] }> = ({ activePort, hotspots = [] }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'sea': return '#0071BC'; // Blue
      case 'air': return '#F27D26'; // Orange
      case 'passenger': return '#10B981'; // Green
      case 'land': return '#6366F1'; // Indigo
      default: return '#94A3B8';
    }
  };

  return (
    <div className="relative w-full aspect-[4/3] bg-blue-50/30 rounded-3xl overflow-hidden border border-blue-100/50 shadow-inner">
      <svg viewBox="0 0 400 300" className="w-full h-full drop-shadow-sm select-none">
        {/* Simplified Dubai Coastline */}
        <path
          d="M 20 280 Q 100 220 180 150 T 380 40"
          fill="none"
          stroke="#0071BC"
          strokeWidth="40"
          strokeLinecap="round"
          className="opacity-5"
        />
        <path
          d="M 20 280 Q 100 220 180 150 T 380 40"
          fill="none"
          stroke="#0071BC"
          strokeWidth="2"
          strokeDasharray="4,4"
          className="opacity-20"
        />
        
        {/* Connection Paths (Visualizing Flow) */}
        <path
          d="M 80 220 L 130 180 L 200 120 L 260 110 L 285 100"
          fill="none"
          stroke="#0071BC"
          strokeWidth="1"
          strokeDasharray="4,4"
          className="opacity-10 animate-[dash_30s_linear_infinite]"
        />
        
        <path
          d="M 90 260 L 360 220"
          fill="none"
          stroke="#6366F1"
          strokeWidth="1"
          strokeDasharray="4,4"
          className="opacity-10 animate-[dash_40s_linear_infinite]"
        />

        {/* Risk Hotspots */}
        {hotspots.map((hotspot) => (
          <RiskHotspotMarker 
            key={hotspot.id} 
            hotspot={hotspot} 
            isHovered={hoveredHotspot === hotspot.id}
            onHover={() => setHoveredHotspot(hotspot.id)}
            onLeave={() => setHoveredHotspot(null)}
          />
        ))}

        {/* Center Markers */}
        {centers.map((center) => (
          <g 
            key={center.id} 
            className="cursor-pointer transition-all duration-300"
            onMouseEnter={() => setHovered(center.id)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Glow effect for active or hovered */}
            {(activePort === center.id || hovered === center.id) && (
              <circle 
                cx={center.x} cy={center.y} r="12" 
                fill={getTypeColor(center.type)} 
                className="opacity-20 animate-ping" 
              />
            )}
            
            <circle 
              cx={center.x} cy={center.y} 
              r={hovered === center.id ? "6" : "4"} 
              fill={activePort === center.id ? '#EF4444' : getTypeColor(center.type)}
              className="transition-all duration-200"
            />
            
            {/* Label - only show on hover or if important */}
            {(hovered === center.id || center.id === 'jebel-ali' || center.id === 'port-rashid' || center.id === 'hatta') && (
              <g>
                <rect 
                  x={center.x + 8} y={center.y - 10} 
                  width={center.name.length * 7} height="20" 
                  rx="4" fill="white" 
                  className="shadow-sm opacity-90"
                />
                <text 
                  x={center.x + 12} y={center.y + 4} 
                  className="text-[9px] font-bold fill-slate-800 pointer-events-none"
                  textAnchor="start"
                >
                  {center.name}
                </text>
              </g>
            )}
          </g>
        ))}
      </svg>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl border border-blue-100 shadow-sm flex flex-col gap-2">
        <p className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-wider">دليل الرموز</p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          <LegendItem color="#0071BC" label="بحري" />
          <LegendItem color="#F27D26" label="شحن جوي" />
          <LegendItem color="#10B981" label="مسافرين" />
          <LegendItem color="#6366F1" label="بري" />
          <LegendItem color="#EF4444" label="تهريب" isHotspot />
          <LegendItem color="#9333EA" label="جيوسياسي" isHotspot />
        </div>
      </div>

      <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1.5 rounded-full text-[10px] font-bold shadow-lg shadow-blue-200">
        تتبع المسار المباشر للمنافذ
      </div>
    </div>
  );
};

function LegendItem({ color, label, isHotspot }: { color: string, label: string, isHotspot?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div 
        className={`w-2 h-2 rounded-full ${isHotspot ? 'animate-pulse ring-2 ring-offset-1 ring-opacity-20' : ''}`} 
        style={{ backgroundColor: color, boxShadow: isHotspot ? `0 0 8px ${color}` : 'none' }}
      ></div>
      <span className="text-[10px] font-bold text-slate-700">{label}</span>
    </div>
  );
}

const RiskHotspotMarker: React.FC<{ 
  hotspot: RiskHotspot, 
  isHovered: boolean, 
  onHover: () => void, 
  onLeave: () => void 
}> = ({ 
  hotspot, 
  isHovered, 
  onHover, 
  onLeave 
}) => {
  const getHotspotColor = (type: string) => {
    switch (type) {
      case 'GEOPOLITICAL': return '#9333EA';
      case 'SMUGGLING': return '#EF4444';
      case 'SECURITY': return '#F59E0B';
      case 'CONGESTION': return '#3B82F6';
      default: return '#F59E0B';
    }
  };

  const color = getHotspotColor(hotspot.type);
  const radius = 8 + (hotspot.intensity / 8);

  return (
    <g 
      className="cursor-help transition-all duration-300"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Outer Glow */}
      <circle
        cx={hotspot.x}
        cy={hotspot.y}
        r={radius * 1.5}
        fill={color}
        className="opacity-10 animate-pulse"
      />
      
      {/* Middle Ring */}
      <circle
        cx={hotspot.x}
        cy={hotspot.y}
        r={radius}
        fill={color}
        className="opacity-20"
      />

      {/* Core */}
      <circle
        cx={hotspot.x}
        cy={hotspot.y}
        r={4}
        fill={color}
        className="opacity-60"
      />

      {/* Tooltip/Label */}
      {isHovered && (
        <g>
          <rect 
            x={hotspot.x + 12} y={hotspot.y - 25} 
            width="100" height="45" 
            rx="8" fill="white" 
            className="shadow-xl filter drop-shadow-lg"
          />
          <text x={hotspot.x + 20} y={hotspot.y - 10} className="text-[10px] font-bold fill-slate-800">
            {hotspot.name}
          </text>
          <text x={hotspot.x + 20} y={hotspot.y + 5} className="text-[8px] font-medium fill-slate-500">
            {hotspot.type} | {hotspot.intensity}%
          </text>
          <line 
            x1={hotspot.x} y1={hotspot.y} 
            x2={hotspot.x + 12} y2={hotspot.y - 10} 
            stroke={color} strokeWidth="1" strokeDasharray="2,2" 
          />
        </g>
      )}
    </g>
  );
}
