import React, { useState } from 'react';
import { Appliance } from '../types';
import { Trash2, Plus, Zap, Clock, Hash } from 'lucide-react';

interface Props {
  appliances: Appliance[];
  setAppliances: React.Dispatch<React.SetStateAction<Appliance[]>>;
}

const ApplianceForm: React.FC<Props> = ({ appliances, setAppliances }) => {
  const [newAppliance, setNewAppliance] = useState<Omit<Appliance, 'id'>>({
    name: '',
    watts: 0,
    quantity: 1,
    hours: 1
  });

  const handleAdd = () => {
    if (!newAppliance.name || newAppliance.watts <= 0) return;
    
    const item: Appliance = {
      ...newAppliance,
      id: Math.random().toString(36).substr(2, 9)
    };
    
    setAppliances([...appliances, item]);
    setNewAppliance({ name: '', watts: 0, quantity: 1, hours: 1 });
  };

  const handleRemove = (id: string) => {
    setAppliances(appliances.filter(a => a.id !== id));
  };

  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
      <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
        <span className="text-teal-400">١.</span> إدخال الأجهزة الكهربائية
      </h2>

      {/* Input Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6 items-end bg-slate-700/30 p-4 rounded-xl">
        <div className="md:col-span-4">
          <label className="block text-slate-400 text-sm mb-1">اسم الجهاز</label>
          <input
            type="text"
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-teal-500 placeholder-slate-600"
            placeholder="مثال: تلفاز"
            value={newAppliance.name}
            onChange={e => setNewAppliance({ ...newAppliance, name: e.target.value })}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-slate-400 text-sm mb-1">القدرة (واط)</label>
          <input
            type="number"
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-teal-500"
            value={newAppliance.watts || ''}
            onChange={e => setNewAppliance({ ...newAppliance, watts: Number(e.target.value) })}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-slate-400 text-sm mb-1">العدد</label>
          <input
            type="number"
            min="1"
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-teal-500"
            value={newAppliance.quantity}
            onChange={e => setNewAppliance({ ...newAppliance, quantity: Number(e.target.value) })}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-slate-400 text-sm mb-1">ساعات/يوم</label>
          <input
            type="number"
            min="0"
            max="24"
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-teal-500"
            value={newAppliance.hours}
            onChange={e => setNewAppliance({ ...newAppliance, hours: Number(e.target.value) })}
          />
        </div>
        <div className="md:col-span-2">
          <button
            onClick={handleAdd}
            className="w-full bg-teal-500 hover:bg-teal-600 text-slate-900 font-bold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            إضافة
          </button>
        </div>
      </div>

      {/* List Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-right text-slate-300">
          <thead className="bg-slate-700/50 text-slate-400 text-sm uppercase">
            <tr>
              <th className="px-4 py-3 rounded-r-lg">الجهاز</th>
              <th className="px-4 py-3"><Zap size={14} className="inline ml-1"/>القدرة</th>
              <th className="px-4 py-3"><Hash size={14} className="inline ml-1"/>العدد</th>
              <th className="px-4 py-3"><Clock size={14} className="inline ml-1"/>ساعات التشغيل</th>
              <th className="px-4 py-3 rounded-l-lg">الإجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {appliances.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-500 italic">
                  لم يتم إضافة أجهزة بعد. أضف جهازك الأول أعلاه.
                </td>
              </tr>
            ) : (
              appliances.map((app) => (
                <tr key={app.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-100">{app.name}</td>
                  <td className="px-4 py-3">{app.watts} واط</td>
                  <td className="px-4 py-3">{app.quantity}</td>
                  <td className="px-4 py-3">{app.hours}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleRemove(app.id)}
                      className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 px-3 py-1 rounded-md text-sm transition-all"
                    >
                      إزالة
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApplianceForm;