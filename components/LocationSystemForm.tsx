import React, { useEffect, useState } from 'react';
import { LocationData, SystemConfig } from '../types';
import { MapPin, Sun, Settings, Battery, Zap } from 'lucide-react';
import { getPeakSunHours } from '../services/geminiService';

interface Props {
  location: LocationData;
  setLocation: React.Dispatch<React.SetStateAction<LocationData>>;
  systemConfig: SystemConfig;
  setSystemConfig: React.Dispatch<React.SetStateAction<SystemConfig>>;
}

const LocationSystemForm: React.FC<Props> = ({ location, setLocation, systemConfig, setSystemConfig }) => {
  const [debouncedCity, setDebouncedCity] = useState(location.city);

  // Debounce city input to avoid API spam
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedCity(location.city);
    }, 1000);
    return () => clearTimeout(timer);
  }, [location.city]);

  // Fetch sun hours when city changes (debounced)
  useEffect(() => {
    if (debouncedCity && location.country) {
      setLocation(prev => ({ ...prev, loading: true }));
      getPeakSunHours(debouncedCity, location.country).then(hours => {
        setLocation(prev => ({ ...prev, peakSunHours: hours, loading: false }));
      });
    }
  }, [debouncedCity, location.country, setLocation]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* Location Section */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
        <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
          <span className="text-teal-400">٢.</span> معلومات الموقع
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-slate-400 text-sm mb-1">الدولة</label>
            <div className="relative">
              <MapPin className="absolute right-3 top-3 text-slate-500" size={16} />
              <input
                type="text"
                className="w-full bg-slate-900 border border-slate-600 rounded-lg pr-10 pl-3 py-2 text-slate-100 focus:outline-none focus:border-teal-500"
                value={location.country}
                onChange={e => setLocation({ ...location, country: e.target.value })}
                placeholder="السعودية"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-slate-400 text-sm mb-1">المدينة</label>
            <input
              type="text"
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-teal-500"
              value={location.city}
              onChange={e => setLocation({ ...location, city: e.target.value })}
              placeholder="الرياض"
            />
          </div>

          <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 flex items-center justify-between">
            <span className="text-slate-400 text-sm">ساعات ذروة الشمس:</span>
            <div className="flex items-center gap-2">
               {location.loading ? (
                 <span className="animate-pulse text-teal-400 text-sm">جاري الحساب...</span>
               ) : (
                 <span className="text-teal-400 font-bold text-xl">{location.peakSunHours}</span>
               )}
               <Sun className="text-yellow-500" size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* System Options Section */}
      <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
        <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
          <span className="text-teal-400">٣.</span> خيارات النظام
        </h2>

        <div className="space-y-4">
           <div>
            <label className="block text-slate-400 text-sm mb-1">قدرة اللوح الواحد (واط)</label>
            <div className="relative">
              <Zap className="absolute right-3 top-3 text-slate-500" size={16} />
              <input
                type="number"
                className="w-full bg-slate-900 border border-slate-600 rounded-lg pr-10 pl-3 py-2 text-slate-100 focus:outline-none focus:border-teal-500"
                value={systemConfig.panelWattage}
                onChange={e => setSystemConfig({ ...systemConfig, panelWattage: Number(e.target.value) })}
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 text-sm mb-1">أيام استقلالية البطارية</label>
            <div className="relative">
              <Battery className="absolute right-3 top-3 text-slate-500" size={16} />
              <input
                type="number"
                step="0.5"
                className="w-full bg-slate-900 border border-slate-600 rounded-lg pr-10 pl-3 py-2 text-slate-100 focus:outline-none focus:border-teal-500"
                value={systemConfig.autonomyDays}
                onChange={e => setSystemConfig({ ...systemConfig, autonomyDays: Number(e.target.value) })}
              />
            </div>
          </div>

           <div>
            <label className="block text-slate-400 text-sm mb-1">جهد النظام (فولت)</label>
            <select
                className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-teal-500"
                value={systemConfig.batteryVoltage}
                onChange={e => setSystemConfig({ ...systemConfig, batteryVoltage: Number(e.target.value) })}
            >
                <option value={12}>12 فولت</option>
                <option value={24}>24 فولت</option>
                <option value={48}>48 فولت</option>
            </select>
          </div>
        </div>
      </div>

    </div>
  );
};

export default LocationSystemForm;