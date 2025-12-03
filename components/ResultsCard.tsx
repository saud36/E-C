import React, { useEffect, useState } from 'react';
import { CalculationResults, LocationData } from '../types';
import { Printer, FileDown, Lightbulb } from 'lucide-react';
import { getRecommendations } from '../services/geminiService';

interface Props {
  results: CalculationResults;
  location: LocationData;
  batteryVoltage: number;
}

const ResultsCard: React.FC<Props> = ({ results, location, batteryVoltage }) => {
  const [aiRecommendation, setAiRecommendation] = useState<string>('');
  const [loadingRecs, setLoadingRecs] = useState(false);

  // Formatter for numbers
  const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 0 });

  useEffect(() => {
    if (results.totalDailyWh > 0 && location.city) {
        setLoadingRecs(true);
        // Debounce simple recommendation fetch
        const timer = setTimeout(() => {
            getRecommendations(results.totalDailyWh, location.city)
                .then(rec => {
                    setAiRecommendation(rec);
                    setLoadingRecs(false);
                });
        }, 2000);
        return () => clearTimeout(timer);
    }
  }, [results.totalDailyWh, location.city]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl h-full flex flex-col">
      <h2 className="text-xl font-bold text-slate-100 mb-6 border-b border-slate-700 pb-4">
        <span className="text-teal-400">٤.</span> النتائج النهائية والتوصيات
      </h2>

      {/* Main Stats */}
      <div className="space-y-6 flex-grow">
        
        <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
          <p className="text-slate-400 text-sm mb-1">إجمالي الاستهلاك اليومي</p>
          <p className="text-3xl font-bold text-teal-400 dir-ltr text-right">
            {fmt(results.totalDailyWh)} <span className="text-base text-slate-500 font-normal">واط-ساعة</span>
          </p>
        </div>

        <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
          <p className="text-slate-400 text-sm mb-1">القدرة المطلوبة للنظام الشمسي</p>
          <p className="text-3xl font-bold text-blue-400 dir-ltr text-right">
            {fmt(results.requiredSystemSizeW)} <span className="text-base text-slate-500 font-normal">واط</span>
          </p>
        </div>

        <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center text-slate-300 border-b border-slate-700/50 pb-2">
                <span>عدد الألواح الشمسية</span>
                <span className="font-bold text-white">{results.numberOfPanels} ألواح</span>
            </div>
            <div className="flex justify-between items-center text-slate-300 border-b border-slate-700/50 pb-2">
                <span>سعة البطارية المطلوبة ({batteryVoltage}V)</span>
                <span className="font-bold text-white">{fmt(results.batteryCapacityAh)} أمبير-ساعة</span>
            </div>
             <div className="flex justify-between items-center text-slate-300 pb-2">
                <span>حجم المحول (Inverter)</span>
                <span className="font-bold text-white">{fmt(results.inverterSizeW)} واط</span>
            </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-slate-700/30 rounded-xl p-4 mt-4 border border-teal-900/30">
            <h3 className="text-teal-400 font-bold mb-2 flex items-center gap-2">
                <Lightbulb size={16} />
                توصيات الذكاء الاصطناعي
            </h3>
            <div className="text-slate-300 text-sm leading-relaxed min-h-[100px]">
                {loadingRecs ? (
                    <div className="flex items-center gap-2 text-slate-500">
                        <span className="animate-pulse">جاري تحليل البيانات...</span>
                    </div>
                ) : (
                    <div className="whitespace-pre-line">{aiRecommendation || 'أدخل البيانات للحصول على توصيات.'}</div>
                )}
            </div>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-4 mt-8">
        <button className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200 py-3 rounded-lg transition-colors border border-slate-600">
             <FileDown size={18} />
             تصدير PDF
        </button>
        <button 
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-600 text-slate-900 font-bold py-3 rounded-lg transition-colors shadow-[0_0_15px_rgba(45,212,191,0.2)]">
             <Printer size={18} />
             طباعة
        </button>
      </div>

    </div>
  );
};

export default ResultsCard;