import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Fingerprint, FileSearch, CheckCircle2, AlertTriangle } from 'lucide-react';
import { ShipmentDetails } from '../types';
import { generateRandomShipment } from '../services/riskService';

export const LiveRiskFeed: React.FC = () => {
  const [feed, setFeed] = useState<ShipmentDetails[]>([]);

  useEffect(() => {
    // Initial feed
    setFeed(Array.from({ length: 5 }, () => generateRandomShipment()));

    const interval = setInterval(() => {
      setFeed(prev => [generateRandomShipment(), ...prev.slice(0, 4)]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <AlertTriangle size={18} className="text-amber-500 animate-pulse" />
          البث المباشر للمخاطر
        </h3>
        <span className="flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
          Live Feed
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-hidden">
        <AnimatePresence initial={false}>
          {feed.map((shipment) => (
            <motion.div
              key={shipment.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                shipment.riskAssessment?.level === 'HIGH' ? 'bg-red-100 text-red-600' :
                shipment.riskAssessment?.level === 'MEDIUM' ? 'bg-amber-100 text-amber-600' :
                'bg-emerald-100 text-emerald-600'
              }`}>
                {shipment.riskAssessment?.action === 'PHYSICAL_INSPECTION' ? <Fingerprint size={20} /> :
                 shipment.riskAssessment?.action === 'DOCUMENT_AUDIT' ? <FileSearch size={20} /> :
                 <CheckCircle2 size={20} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <p className="text-xs font-bold text-slate-800 truncate">{shipment.id}</p>
                  <span className="text-[9px] font-bold text-slate-400">
                    {shipment.riskAssessment?.score}%
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 truncate">{shipment.company}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      <div className="mt-4 pt-4 border-t border-slate-100">
        <button className="w-full py-2 text-[10px] font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
          عرض جميع التنبيهات
        </button>
      </div>
    </div>
  );
};
