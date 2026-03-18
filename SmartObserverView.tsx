import React, { useState, useEffect } from 'react';
import { 
  Truck, 
  Map as MapIcon, 
  Clock, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle,
  Navigation,
  Activity,
  Search,
  Filter,
  ChevronRight,
  ChevronLeft,
  Maximize2,
  Minimize2,
  Info,
  Zap,
  Thermometer,
  AlertCircle,
  Plane,
  Anchor,
  Globe,
  TrendingUp,
  ShieldCheck,
  ShieldX,
  Check,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { LiveShipmentTracking, RouteCheckpoint, RouteDefinition, RoutePoint, RiskHotspot } from '../types';

const MOCK_DEVIATION_DATA = [
  { time: '08:00', deviation: 2 },
  { time: '09:00', deviation: 5 },
  { time: '10:00', deviation: 12 },
  { time: '11:00', deviation: 8 },
  { time: '12:00', deviation: 15 },
  { time: '13:00', deviation: 25 },
  { time: '14:00', deviation: 18 },
];

const MOCK_HOTSPOTS: RiskHotspot[] = [
  { id: 'h1', name: 'منطقة جبل علي', x: 150, y: 150, intensity: 85, type: 'SMUGGLING' },
  { id: 'h2', name: 'منفذ حتا', x: 400, y: 250, intensity: 65, type: 'CONGESTION' },
  { id: 'h3', name: 'مطار دبي', x: 100, y: 80, intensity: 45, type: 'SECURITY' },
  { id: 'h4', name: 'منطقة صحار', x: 550, y: 350, intensity: 90, type: 'GEOPOLITICAL' },
  { id: 'h5', name: 'طريق الشارقة', x: 250, y: 100, intensity: 75, type: 'SMUGGLING' }
];

const ROUTES: RouteDefinition[] = [
  {
    id: 'oman-dubai',
    name: 'ممر عمان - دبي',
    color: '#3B82F6',
    points: [
      { id: 'muscat', name: 'ميناء مسقط', x: 700, y: 500, type: 'PORT' },
      { id: 'sohar', name: 'ميناء صحار', x: 550, y: 350, type: 'PORT' },
      { id: 'wajajah', name: 'منفذ الوجاجة', x: 450, y: 280, type: 'BORDER' },
      { id: 'hatta', name: 'منفذ حتا', x: 400, y: 250, type: 'BORDER' },
      { id: 'jebel-ali', name: 'ميناء جبل علي', x: 150, y: 150, type: 'PORT' },
      { id: 'dubai-airport', name: 'مطار دبي', x: 100, y: 80, type: 'AIRPORT' }
    ]
  },
  {
    id: 'airport-port',
    name: 'نقل مطار - ميناء',
    color: '#10B981',
    points: [
      { id: 'dxb', name: 'مطار دبي الدولي', x: 100, y: 80, type: 'AIRPORT' },
      { id: 'dwc', name: 'مطار آل مكتوم', x: 120, y: 300, type: 'AIRPORT' },
      { id: 'jebel-ali', name: 'ميناء جبل علي', x: 150, y: 150, type: 'PORT' }
    ]
  },
  {
    id: 'regional-transit',
    name: 'ترانزيت إقليمي',
    color: '#F59E0B',
    points: [
      { id: 'abu-dhabi', name: 'أبوظبي', x: 50, y: 450, type: 'PORT' },
      { id: 'dubai', name: 'دبي', x: 150, y: 150, type: 'PORT' },
      { id: 'sharjah', name: 'الشارقة', x: 250, y: 100, type: 'PORT' }
    ]
  }
];

const MOCK_SHIPMENTS: LiveShipmentTracking[] = [
  {
    id: 'TRK-2026-9921',
    declarationId: 'DEC-8821-OM',
    routeId: 'oman-dubai',
    currentLocation: { lat: 24.8, lng: 56.1, speed: 85, heading: 310, timestamp: new Date().toISOString() },
    eta: '2026-03-18T14:30:00Z',
    status: 'NORMAL',
    riskScore: 22,
    zone: 'HATTA',
    route: [
      { id: 'sohar', name: 'ميناء صحار', location: { lat: 24.3, lng: 56.6, timestamp: '2026-03-18T06:00:00Z' }, status: 'COMPLETED', arrivalActual: '2026-03-18T06:15:00Z', arrivalPlanned: '2026-03-18T06:00:00Z', sealIntact: true },
      { id: 'wajajah', name: 'منفذ الوجاجة', location: { lat: 24.6, lng: 56.3, timestamp: '2026-03-18T08:30:00Z' }, status: 'COMPLETED', arrivalActual: '2026-03-18T08:45:00Z', arrivalPlanned: '2026-03-18T08:30:00Z', sealIntact: true },
      { id: 'hatta', name: 'منفذ حتا', location: { lat: 24.8, lng: 56.1, timestamp: '2026-03-18T10:00:00Z' }, status: 'IN_PROGRESS', arrivalPlanned: '2026-03-18T10:00:00Z', sealIntact: true },
      { id: 'jebel-ali', name: 'ميناء جبل علي', location: { lat: 25.0, lng: 55.0, timestamp: '2026-03-18T14:30:00Z' }, status: 'PENDING', arrivalPlanned: '2026-03-18T14:30:00Z' }
    ]
  },
  {
    id: 'TRK-2026-4412',
    declarationId: 'DEC-4412-AP',
    routeId: 'airport-port',
    currentLocation: { lat: 25.1, lng: 55.2, speed: 60, heading: 220, timestamp: new Date().toISOString() },
    eta: '2026-03-18T12:00:00Z',
    status: 'NORMAL',
    riskScore: 15,
    zone: 'DUBAI',
    route: [
      { id: 'dxb', name: 'مطار دبي الدولي', location: { lat: 25.2, lng: 55.3, timestamp: '2026-03-18T09:00:00Z' }, status: 'COMPLETED', arrivalActual: '2026-03-18T09:10:00Z', arrivalPlanned: '2026-03-18T09:00:00Z', sealIntact: true },
      { id: 'dwc', name: 'مطار آل مكتوم', location: { lat: 24.9, lng: 55.1, timestamp: '2026-03-18T11:00:00Z' }, status: 'IN_PROGRESS', arrivalPlanned: '2026-03-18T11:00:00Z', sealIntact: false },
      { id: 'jebel-ali', name: 'ميناء جبل علي', location: { lat: 25.0, lng: 55.0, timestamp: '2026-03-18T12:00:00Z' }, status: 'PENDING', arrivalPlanned: '2026-03-18T12:00:00Z' }
    ]
  },
  {
    id: 'TRK-2026-1122',
    declarationId: 'DEC-1122-RT',
    routeId: 'regional-transit',
    currentLocation: { lat: 25.3, lng: 55.4, speed: 75, heading: 45, timestamp: new Date().toISOString() },
    eta: '2026-03-18T16:00:00Z',
    status: 'NORMAL',
    riskScore: 10,
    zone: 'SHARJAH',
    route: [
      { id: 'abu-dhabi', name: 'أبوظبي', location: { lat: 24.4, lng: 54.4, timestamp: '2026-03-18T12:00:00Z' }, status: 'COMPLETED', arrivalActual: '2026-03-18T12:15:00Z', arrivalPlanned: '2026-03-18T12:00:00Z', sealIntact: true },
      { id: 'dubai', name: 'دبي', location: { lat: 25.1, lng: 55.2, timestamp: '2026-03-18T14:00:00Z' }, status: 'COMPLETED', arrivalActual: '2026-03-18T14:10:00Z', arrivalPlanned: '2026-03-18T14:00:00Z', sealIntact: true },
      { id: 'sharjah', name: 'الشارقة', location: { lat: 25.3, lng: 55.4, timestamp: '2026-03-18T16:00:00Z' }, status: 'IN_PROGRESS', arrivalPlanned: '2026-03-18T16:00:00Z', sealIntact: true }
    ]
  }
];

const ZONES = [
  { id: 'ALL', name: 'كافة المناطق' },
  { id: 'DUBAI', name: 'دبي' },
  { id: 'HATTA', name: 'حتا' },
  { id: 'JEBEL_ALI', name: 'جبل علي' },
  { id: 'SHARJAH', name: 'الشارقة' },
  { id: 'ABU_DHABI', name: 'أبوظبي' }
];

export const LiveTrackingView: React.FC = () => {
  const [activeRouteId, setActiveRouteId] = useState<string>(ROUTES[0].id);
  const [selectedZone, setSelectedZone] = useState<string>('ALL');
  const [selectedShipment, setSelectedShipment] = useState<LiveShipmentTracking>(MOCK_SHIPMENTS[0]);
  const [truckPos, setTruckPos] = useState({ x: 425, y: 265 });
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);

  const activeRoute = ROUTES.find(r => r.id === activeRouteId) || ROUTES[0];
  
  const filteredShipments = MOCK_SHIPMENTS.filter(s => {
    const matchesRoute = s.routeId === activeRouteId;
    const matchesZone = selectedZone === 'ALL' || s.zone === selectedZone;
    return matchesRoute && matchesZone;
  });

  // Update truck position when shipment changes
  useEffect(() => {
    if (selectedShipment.routeId === 'oman-dubai') {
      setTruckPos({ x: 425, y: 265 });
    } else if (selectedShipment.routeId === 'airport-port') {
      setTruckPos({ x: 110, y: 190 });
    }
  }, [selectedShipment]);

  // Simulate movement
  useEffect(() => {
    const interval = setInterval(() => {
      setTruckPos(prev => {
        const targetPoint = activeRoute.points[activeRoute.points.length - 1];
        const dx = (targetPoint.x - prev.x) * 0.005;
        const dy = (targetPoint.y - prev.y) * 0.005;
        return { x: prev.x + dx, y: prev.y + dy };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeRoute]);

  const getPathData = (points: RoutePoint[]) => {
    return points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
  };

  return (
    <div className="relative h-[calc(100vh-120px)] bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl" dir="rtl">
      {/* Route Selector Overlay */}
      <div className="absolute top-24 right-6 z-50 flex flex-col gap-4">
        {/* Zone Filter Dropdown */}
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-xl p-2 shadow-xl">
          <p className="text-[9px] font-bold text-slate-500 mb-2 px-2">تصفية حسب المنطقة الجغرافية</p>
          <select 
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="w-full bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-blue-500"
          >
            {ZONES.map(zone => (
              <option key={zone.id} value={zone.id}>{zone.name}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          {ROUTES.map(route => (
            <button
              key={route.id}
              onClick={() => {
                setActiveRouteId(route.id);
                const shipment = MOCK_SHIPMENTS.find(s => s.routeId === route.id);
                if (shipment) setSelectedShipment(shipment);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                activeRouteId === route.id 
                  ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-900/50' 
                  : 'bg-slate-900/80 backdrop-blur-md border-slate-700 text-slate-400 hover:text-white hover:border-slate-500'
              }`}
            >
              {route.name}
            </button>
          ))}
        </div>
      </div>

      {/* Map Layer */}
      <div className="absolute inset-0 bg-[#0B1120]">
        <svg viewBox="0 0 800 600" className="w-full h-full">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>
            </pattern>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Heatmap Layer */}
          <AnimatePresence>
            {showHeatmap && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {MOCK_HOTSPOTS.map((hotspot) => (
                  <g key={hotspot.id}>
                    <circle 
                      cx={hotspot.x} 
                      cy={hotspot.y} 
                      r={hotspot.intensity * 0.7} 
                      fill={hotspot.intensity > 80 ? '#EF4444' : hotspot.intensity > 60 ? '#F59E0B' : '#3B82F6'} 
                      className="opacity-30"
                      filter="url(#glow)"
                    >
                      <animate 
                        attributeName="r" 
                        values={`${hotspot.intensity * 0.5};${hotspot.intensity * 0.7};${hotspot.intensity * 0.5}`} 
                        dur="4s" 
                        repeatCount="indefinite" 
                      />
                    </circle>
                    <circle 
                      cx={hotspot.x} 
                      cy={hotspot.y} 
                      r={hotspot.intensity * 0.3} 
                      fill={hotspot.intensity > 80 ? '#EF4444' : hotspot.intensity > 60 ? '#F59E0B' : '#3B82F6'} 
                      className="opacity-50"
                    />
                  </g>
                ))}
              </motion.g>
            )}
          </AnimatePresence>

          {/* Landmass */}
          <path 
            d="M 0 100 Q 200 50 400 200 T 800 400 L 800 600 L 0 600 Z" 
            fill="#0F172A" 
            className="opacity-50"
          />

          {/* Route Path */}
          <path
            d={getPathData(activeRoute.points)}
            fill="none"
            stroke={activeRoute.color}
            strokeWidth="8"
            strokeLinecap="round"
            className="opacity-10"
          />
          <motion.path
            d={getPathData(activeRoute.points)}
            fill="none"
            stroke={activeRoute.color}
            strokeWidth="2"
            strokeDasharray="10,10"
            initial={{ strokeDashoffset: 100 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />

          {/* Checkpoints */}
          {activeRoute.points.map((point) => (
            <g key={point.id} className="cursor-pointer group">
              <circle 
                cx={point.x} cy={point.y} r="6" 
                fill={point.x > truckPos.x ? '#10B981' : '#475569'} 
                className="transition-all duration-300 group-hover:r-8"
              />
              <circle 
                cx={point.x} cy={point.y} r="12" 
                fill="none" stroke={activeRoute.color} 
                strokeWidth="1" className="opacity-20 animate-pulse"
              />
              <text 
                x={point.x} y={point.y + 25} 
                textAnchor="middle" 
                className="fill-slate-400 text-[10px] font-bold pointer-events-none"
              >
                {point.name}
              </text>
            </g>
          ))}

          {/* Moving Truck */}
          <motion.g
            animate={{ x: truckPos.x, y: truckPos.y }}
            transition={{ type: "spring", stiffness: 50 }}
          >
            <circle r="20" fill={`${activeRoute.color}22`} className="animate-pulse" />
            <circle r="8" fill={activeRoute.color} filter="url(#glow)" />
            <g transform="translate(-10, -10) scale(0.8)">
              <Truck size={24} className="text-white" />
            </g>
            
            <foreignObject x="20" y="-40" width="120" height="40">
              <div className="bg-slate-900/90 text-white text-[9px] px-2 py-1 rounded-lg shadow-lg border border-slate-700 font-bold">
                <div className="flex justify-between">
                  <span>السرعة:</span>
                  <span>{selectedShipment.currentLocation.speed} كم/س</span>
                </div>
                <div className="flex justify-between">
                  <span>ETA:</span>
                  <span>{new Date(selectedShipment.eta).toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            </foreignObject>
          </motion.g>
        </svg>
      </div>

      {/* Map Controls */}
      <div className="absolute top-6 right-6 flex flex-col gap-3">
        <MapControlButton icon={<Maximize2 size={18} />} onClick={() => {}} tooltip="ملء الشاشة" />
        <MapControlButton 
          icon={<Thermometer size={18} />} 
          active={showHeatmap} 
          onClick={() => setShowHeatmap(!showHeatmap)} 
          tooltip="خريطة الحرارة (الازدحام)" 
        />
        <MapControlButton icon={<Zap size={18} />} onClick={() => {}} tooltip="الممر الأخضر الذكي" />
      </div>

      {/* Top Status Bar */}
      <div className="absolute top-6 left-6 right-80 flex gap-4">
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-2xl p-3 flex items-center gap-4 shadow-xl">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-bold text-slate-300">تتبع مباشر نشط</span>
          </div>
          <div className="h-4 w-px bg-slate-700"></div>
          <div className="flex items-center gap-2">
            <Globe size={14} className="text-blue-400" />
            <span className="text-xs text-slate-400">المسار: <span className="text-white font-bold">{activeRoute.name}</span></span>
          </div>
          {showHeatmap && (
            <>
              <div className="h-4 w-px bg-slate-700"></div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-slate-400">مستوى المخاطر:</span>
                <div className="flex gap-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span className="text-[9px] text-slate-400">مرتفع</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                    <span className="text-[9px] text-slate-400">متوسط</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-[9px] text-slate-400">منخفض</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Side Panel (Shipment Info) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            className="absolute top-0 right-0 bottom-0 w-80 bg-slate-900/95 backdrop-blur-xl border-l border-slate-800 shadow-2xl flex flex-col z-40"
          >
            <div className="p-6 border-b border-slate-800">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white">تفاصيل الشحنة</h3>
                <button onClick={() => setIsSidebarOpen(false)} className="text-slate-500 hover:text-white">
                  <ChevronRight size={20} />
                </button>
              </div>
              <div className="bg-blue-600/10 border border-blue-500/20 rounded-2xl p-4">
                <p className="text-[10px] text-blue-400 font-bold uppercase tracking-wider mb-1">رقم التتبع</p>
                <p className="text-xl font-bold text-white font-mono">{selectedShipment.id}</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {/* Shipment Selector */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase mb-3 tracking-wider">الشحنات النشطة في المسار</h4>
                <div className="space-y-2">
                  {filteredShipments.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedShipment(s)}
                      className={`w-full p-3 rounded-xl border transition-all text-right ${
                        selectedShipment.id === s.id
                          ? 'bg-blue-600/20 border-blue-500/50 text-white'
                          : 'bg-slate-800/30 border-slate-700 text-slate-400 hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold">{s.id}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                          s.status === 'CRITICAL' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {s.status === 'NORMAL' ? 'منتظم' : 'تأخير'}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 rounded-2xl p-3 border border-slate-700">
                  <p className="text-[9px] text-slate-500 mb-1">المخاطر</p>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${selectedShipment.riskScore > 50 ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                    <span className="text-sm font-bold text-white">{selectedShipment.riskScore}%</span>
                  </div>
                </div>
                <div className="bg-slate-800/50 rounded-2xl p-3 border border-slate-700">
                  <p className="text-[9px] text-slate-500 mb-1">الحالة</p>
                  <span className={`text-sm font-bold ${selectedShipment.status === 'NORMAL' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {selectedShipment.status === 'NORMAL' ? 'منتظم' : 'حرج'}
                  </span>
                </div>
              </div>

              {/* Route Deviation Chart */}
              <div className="bg-slate-800/50 rounded-3xl p-5 border border-slate-700">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <TrendingUp size={14} className="text-blue-400" />
                    انحراف المسار (%)
                  </h4>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    مستقر
                  </span>
                </div>
                <div className="h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOCK_DEVIATION_DATA}>
                      <defs>
                        <linearGradient id="colorDev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                      <XAxis 
                        dataKey="time" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#64748B', fontSize: 10 }}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#64748B', fontSize: 10 }}
                        width={25}
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #334155', borderRadius: '8px' }}
                        itemStyle={{ color: '#F8FAFC', fontSize: '10px' }}
                        labelStyle={{ color: '#94A3B8', fontSize: '10px' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="deviation" 
                        stroke="#3B82F6" 
                        fillOpacity={1} 
                        fill="url(#colorDev)" 
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[9px] text-slate-500 mt-3 leading-relaxed">
                  يوضح هذا الرسم البياني نسبة الانحراف اللحظي للشحنة عن المسار المخطط له مسبقاً بناءً على بيانات GPS.
                </p>
              </div>

              {/* Temporal Analysis Section */}
              <div className="bg-slate-800/50 rounded-3xl p-5 border border-slate-700">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <Clock size={14} className="text-blue-400" />
                    التحليل الزمني (Expected vs Actual)
                  </h4>
                  <span className="text-[9px] font-bold text-slate-500">مباشر</span>
                </div>
                <div className="space-y-4">
                  {selectedShipment.route.map((point, i) => {
                    const isDelayed = point.arrivalActual && new Date(point.arrivalActual) > new Date(point.arrivalPlanned);
                    const delayMinutes = point.arrivalActual 
                      ? Math.max(0, Math.round((new Date(point.arrivalActual).getTime() - new Date(point.arrivalPlanned).getTime()) / 60000))
                      : 0;
                    const isCompleted = point.status === 'COMPLETED';
                    const isInProgress = point.status === 'IN_PROGRESS';

                    return (
                      <div key={point.id} className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-bold ${isCompleted ? 'text-slate-300' : isInProgress ? 'text-blue-400' : 'text-slate-600'}`}>
                              {point.name}
                            </span>
                            {point.sealIntact !== undefined && (
                              <div className={`flex items-center justify-center w-3.5 h-3.5 rounded-full ${point.sealIntact ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                {point.sealIntact ? <Check size={10} /> : <X size={10} />}
                              </div>
                            )}
                          </div>
                          {isDelayed && isCompleted && (
                            <span className="text-[9px] font-bold text-red-400">+{delayMinutes} د</span>
                          )}
                        </div>
                        <div className="relative h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                          {/* Planned Bar */}
                          <div className="absolute inset-0 bg-slate-700 rounded-full"></div>
                          {/* Actual/Progress Bar */}
                          {isCompleted && (
                            <div 
                              className={`absolute inset-y-0 left-0 rounded-full ${isDelayed ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: isDelayed ? '100%' : '100%' }}
                            ></div>
                          )}
                          {isInProgress && (
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: '60%' }}
                              className="absolute inset-y-0 left-0 bg-blue-500 rounded-full"
                            ></motion.div>
                          )}
                        </div>
                        <div className="flex justify-between text-[8px] font-mono">
                          <span className="text-slate-500">مخطط: {new Date(point.arrivalPlanned).toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' })}</span>
                          {point.arrivalActual && (
                            <span className={isDelayed ? 'text-red-400' : 'text-emerald-400'}>
                              فعلي: {new Date(point.arrivalActual).toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-wider">الخط الزمني للمسار</h4>
                <div className="space-y-6 relative before:absolute before:right-3 before:top-2 before:bottom-2 before:w-px before:bg-slate-800">
                  {selectedShipment.route.map((point, i) => {
                    const isDelayed = point.arrivalActual && new Date(point.arrivalActual) > new Date(point.arrivalPlanned);
                    const delayMinutes = point.arrivalActual 
                      ? Math.round((new Date(point.arrivalActual).getTime() - new Date(point.arrivalPlanned).getTime()) / 60000)
                      : 0;

                    return (
                      <div key={point.id} className="relative pr-8">
                        <div className={`absolute right-0 top-1 w-6 h-6 rounded-full border-4 border-slate-900 flex items-center justify-center ${
                          point.status === 'COMPLETED' ? (isDelayed ? 'bg-amber-500' : 'bg-emerald-500') :
                          point.status === 'IN_PROGRESS' ? 'bg-blue-500 animate-pulse' :
                          'bg-slate-700'
                        }`}>
                          {point.status === 'COMPLETED' ? (
                            isDelayed ? <AlertTriangle size={12} className="text-white" /> : <CheckCircle2 size={12} className="text-white" />
                          ) : null}
                        </div>
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className={`text-sm font-bold ${point.status === 'PENDING' ? 'text-slate-500' : 'text-white'} flex items-center gap-2`}>
                                {point.name}
                                {point.sealIntact !== undefined && (
                                  <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] font-bold ${point.sealIntact ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                    {point.sealIntact ? <ShieldCheck size={10} /> : <ShieldX size={10} />}
                                    {point.sealIntact ? 'سليم' : 'منتهك'}
                                  </span>
                                )}
                              </p>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-1">
                              <span className="text-[9px] text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">
                                مخطط: {new Date(point.arrivalPlanned).toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' })}
                              </span>
                              {point.arrivalActual && (
                                <span className={`text-[9px] px-1.5 py-0.5 rounded ${isDelayed ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                                  فعلي: {new Date(point.arrivalActual).toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              )}
                            </div>
                            {isDelayed && (
                              <p className="text-[9px] text-red-400 font-bold mt-1 flex items-center gap-1">
                                <Clock size={10} />
                                تأخير: {delayMinutes} دقيقة
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-800">
              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-2xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
                <Activity size={18} />
                فتح التقرير التفصيلي
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar Toggle */}
      {!isSidebarOpen && (
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="absolute top-1/2 right-0 -translate-y-1/2 bg-slate-900 border border-slate-800 p-2 rounded-l-xl text-white shadow-2xl z-50"
        >
          <ChevronLeft size={20} />
        </button>
      )}

      {/* Bottom Timeline Bar */}
      <div className="absolute bottom-6 left-6 right-6 h-24 bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-3xl p-4 flex items-center gap-8 shadow-2xl">
        <div className="flex flex-col items-center justify-center px-4 border-l border-slate-700">
          <p className="text-[10px] text-slate-500 font-bold uppercase">المسافة المتبقية</p>
          <p className="text-xl font-bold text-white">142 كم</p>
        </div>
        <div className="flex-1 flex justify-between items-center px-8 relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-800 -translate-y-1/2 rounded-full"></div>
          <div className="absolute top-1/2 left-0 h-1 bg-blue-500 -translate-y-1/2 rounded-full" style={{ width: '65%' }}></div>
          
          {selectedShipment.route.map((point, i) => (
            <TimelineNode 
              key={point.id}
              label={point.name} 
              plannedTime={point.arrivalPlanned} 
              actualTime={point.arrivalActual}
              completed={point.status === 'COMPLETED'}
              active={point.status === 'IN_PROGRESS'}
              sealIntact={point.sealIntact}
            />
          ))}
        </div>
        <div className="flex flex-col items-center justify-center px-4 border-r border-slate-700">
          <p className="text-[10px] text-slate-500 font-bold uppercase">الوقت المقدر</p>
          <p className="text-xl font-bold text-blue-400">03:45 س</p>
        </div>
      </div>
    </div>
  );
};

interface MapControlButtonProps {
  icon: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  tooltip: string;
}

const MapControlButton: React.FC<MapControlButtonProps> = ({ icon, onClick, active, tooltip }) => {
  return (
    <div className="group relative">
      <button 
        onClick={onClick}
        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 shadow-xl border ${
          active ? 'bg-blue-600 border-blue-400 text-white' : 'bg-slate-900/80 backdrop-blur-md border-slate-700 text-slate-400 hover:text-white hover:border-slate-500'
        }`}
      >
        {icon}
      </button>
      <div className="absolute right-14 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {tooltip}
      </div>
    </div>
  );
};

interface TimelineNodeProps {
  label: string;
  plannedTime: string;
  actualTime?: string;
  completed?: boolean;
  active?: boolean;
  sealIntact?: boolean;
}

const TimelineNode: React.FC<TimelineNodeProps> = ({ label, plannedTime, actualTime, completed, active, sealIntact }) => {
  const isDelayed = actualTime && new Date(actualTime) > new Date(plannedTime);
  const formattedPlanned = new Date(plannedTime).toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' });
  const formattedActual = actualTime ? new Date(actualTime).toLocaleTimeString('ar-AE', { hour: '2-digit', minute: '2-digit' }) : undefined;

  return (
    <div className="relative flex flex-col items-center">
      <div className={`w-4 h-4 rounded-full border-4 border-slate-900 z-10 flex items-center justify-center ${
        completed ? (isDelayed ? 'bg-amber-500' : 'bg-emerald-500') : active ? 'bg-blue-500 animate-ping' : 'bg-slate-700'
      }`}>
        {sealIntact !== undefined && (
          <div className={`absolute -top-2 -right-2 w-3 h-3 rounded-full flex items-center justify-center border border-slate-900 ${sealIntact ? 'bg-emerald-500' : 'bg-red-500'}`}>
            {sealIntact ? <Check size={6} className="text-white" /> : <X size={6} className="text-white" />}
          </div>
        )}
      </div>
      <div className="mt-2 text-center">
        <p className={`text-[10px] font-bold ${active ? 'text-white' : 'text-slate-500'}`}>{label}</p>
        <div className="flex flex-col gap-0.5 mt-0.5">
          <p className="text-[7px] font-mono text-slate-500">مخطط: {formattedPlanned}</p>
          {formattedActual && (
            <p className={`text-[7px] font-mono font-bold ${isDelayed ? 'text-red-400' : 'text-emerald-400'}`}>
              فعلي: {formattedActual}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
