'use client';

import React from 'react';
import { useFridge, DietType } from '@/context/FridgeContext';
import { Settings, Leaf, Flame, ShieldAlert, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DietToggle() {
  const { diet, setDiet } = useFridge();

  const diets: { id: DietType; label: string; icon: React.ReactNode; color: string }[] = [
    { id: 'Standard', label: 'Standard', icon: <Globe size={14} />, color: 'zinc' },
    { id: 'Veggie', label: 'Wege', icon: <Leaf size={14} />, color: 'green' },
    { id: 'Keto', label: 'Keto', icon: <Flame size={14} />, color: 'orange' },
    { id: 'Vegan', label: 'Wegańska', icon: <ShieldAlert size={14} />, color: 'emerald' }
  ];

  return (
    <div className="max-w-2xl mx-auto mb-8 p-4 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-100 dark:border-zinc-800">
      <div className="flex items-center gap-2 mb-3 px-2">
        <Settings size={16} className="text-zinc-400" />
        <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Ustawienia Diety</span>
      </div>
      
      <div className="grid grid-cols-4 gap-2">
        {diets.map((d) => (
          <button
            key={d.id}
            onClick={() => setDiet(d.id)}
            className={`relative flex flex-col items-center justify-center p-3 rounded-xl transition-all ${
              diet === d.id 
                ? 'bg-white dark:bg-zinc-800 shadow-sm border-b-2 border-zinc-900 dark:border-white'
                : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/50 grayscale opacity-60'
            }`}
          >
            <div className={`p-1.5 rounded-lg mb-1 ${
              diet === d.id ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900' : 'bg-transparent text-zinc-400'
            }`}>
              {d.icon}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-tight ${
              diet === d.id ? 'text-zinc-900 dark:text-white' : 'text-zinc-400'
            }`}>
              {d.label}
            </span>
          </button>
        ))}
      </div>
      
      {diet === 'Keto' && (
        <motion.p 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-3 px-3 py-1.5 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 text-[10px] font-bold rounded-lg border border-orange-100 dark:border-orange-900/10 italic"
        >
          Filtr Keto aktywny: AI odrzuca przepisy z mąką/makaronem, skupiając się na białku i tłuszczach.
        </motion.p>
      )}
    </div>
  );
}
