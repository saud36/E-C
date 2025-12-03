import React, { useState, useEffect } from 'react';
import { Appliance, LocationData, SystemConfig, CalculationResults } from './types';
import ApplianceForm from './components/ApplianceForm';
import LocationSystemForm from './components/LocationSystemForm';
import ResultsCard from './components/ResultsCard';
import { Sun } from 'lucide-react';

const App: React.FC = () => {
  // --- State ---
  const [appliances, setAppliances] = useState<Appliance[]>([
    { id: '1', name: 'تلفزيون', watts: 150, quantity: 1, hours: 5 },
    { id: '2', name: 'ثلاجة', watts: 200, quantity: 1, hours: 12 },
    { id: '3', name: 'مكيف هواء', watts: 1500, quantity: 2, hours: 6 },
  ]);

  const [location, setLocation] = useState<LocationData>({
    country: 'السعودية',
    city: 'الرياض',
    peakSunHours: 5.5,
    loading: false,
  });

  const [systemConfig, setSystemConfig] = useState<SystemConfig>({
    panelWattage: 545,
    batteryVoltage: 24,
    autonomyDays: 1,
  });

  const [results, setResults] = useState<CalculationResults>({
    totalDailyWh: 0,
    requiredSystemSizeW: 0,
    numberOfPanels: 0,
    batteryCapacityAh: 0,
    inverterSizeW: 0,
  });

  // --- Calculations ---
  useEffect(() => {
    // 1. Total Energy (Wh)
    const totalDailyWh = appliances.reduce((acc, app) => {
      return acc + (app.watts * app.quantity * app.hours);
    }, 0);

    // 2. System Losses Factor (Default ~1.3)
    const systemLossFactor = 1.3;

    // 3. Required PV Power (W) = (Total Energy * Loss Factor) / Peak Sun Hours
    // Prevent division by zero
    const peakHours = location.peakSunHours > 0 ? location.peakSunHours : 5;
    const requiredSystemSizeW = Math.ceil((totalDailyWh * systemLossFactor) / peakHours);

    // 4. Number of Panels
    const numberOfPanels = Math.ceil(requiredSystemSizeW / systemConfig.panelWattage);

    // 5. Inverter Size (Sum of all loads * 1.25 safety/surge factor)
    const totalLoadW = appliances.reduce((acc, app) => acc + (app.watts * app.quantity), 0);
    const inverterSizeW = Math.ceil(totalLoadW * 1.25);

    // 6. Battery Capacity (Ah)
    // Formula: (Total Energy * Autonomy Days) / (System Voltage * DOD * Efficiency)
    // DOD (Depth of Discharge) assumed 50% (0.5) for Lead Acid, Efficiency 0.85
    const dod = 0.5;
    const batteryEff = 0.85;
    const batteryCapacityAh = Math.ceil(
      (totalDailyWh * systemConfig.autonomyDays) / (systemConfig.batteryVoltage * dod * batteryEff)
    );

    setResults({
      totalDailyWh,
      requiredSystemSizeW,
      numberOfPanels,
      batteryCapacityAh,
      inverterSizeW,
    });
  }, [appliances, location.peakSunHours, systemConfig]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Title Block - Right Side (First in RTL flow) */}
            <div className="text-center md:text-right w-full md:w-auto order-2 md:order-1">
              <div className="flex items-center justify-center md:justify-end gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl font-bold text-white">.Energy & Control Co</h1>
                <Sun className="text-yellow-500 animate-spin-slow" size={40} />
              </div>
              <p className="text-slate-400 text-lg">أدخل معلومات استهلاكك والموقع للحصول على تحليل لنظام الطاقة الشمسية المناسب لك.</p>
            </div>

            {/* Logo Block - Left Side (End in RTL flow) */}
            <div className="order-1 md:order-2">
              <img 
                src="https://enco.com.sa/wp-content/uploads/2025/08/cropped-Sub-mark-02.png" 
                alt="ENCO Energy & Control Co." 
                className="h-24 w-auto object-contain"
              />
            </div>

          </div>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Input Area (Visually Right, DOM Start) */}
          <div className="lg:col-span-2 space-y-8 order-2 lg:order-1">
             <ApplianceForm appliances={appliances} setAppliances={setAppliances} />
             <LocationSystemForm 
                location={location} 
                setLocation={setLocation}
                systemConfig={systemConfig}
                setSystemConfig={setSystemConfig}
             />
          </div>

          {/* Results Area (Visually Left, DOM End) */}
          <div className="lg:col-span-1 order-1 lg:order-2">
            <div className="sticky top-8">
              <ResultsCard 
                results={results} 
                location={location}
                batteryVoltage={systemConfig.batteryVoltage}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;