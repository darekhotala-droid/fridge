'use client';

import React from 'react';
import { useFridge } from '@/context/FridgeContext';
import { Trash2, Smartphone, HelpCircle, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductList() {
  const { ingredients, removeIngredient, diet } = useFridge();

  if (ingredients.length === 0) return null;

  // Filter based on diet (Example: Keto hides grains/pasta)
  const filteredIngredients = ingredients.filter(item => {
    if (diet === 'Keto') {
      const forbidden = ['makaron', 'ryż', 'chleb', 'mąka', 'kasza'];
      return !forbidden.some(f => item.name.toLowerCase().includes(f));
    }
    return true;
  });

  return (
    <div className="max-w-2xl mx-auto mt-8">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-100 italic">Twoje Zapasy</h3>
        <span className="text-xs font-medium text-zinc-400">{filteredIngredients.length} produktów</span>
      </div>

      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {filteredIngredients.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group flex items-center justify-between p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${
                  item.source === 'scan' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-500' :
                  item.source === 'cabinet' ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-500' :
                  'bg-zinc-50 dark:bg-zinc-800 text-zinc-500'
                }`}>
                  {item.source === 'scan' ? <Smartphone size={18} /> : 
                   item.source === 'cabinet' ? <HelpCircle size={18} /> : 
                   <User size={18} />}
                </div>
                <span className="font-bold text-zinc-700 dark:text-zinc-200 capitalize">{item.name}</span>
              </div>
              
              <button
                onClick={() => removeIngredient(item.id)}
                className="p-2 text-zinc-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={18} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {ingredients.length > filteredIngredients.length && (
        <p className="mt-4 text-center text-xs text-orange-500 font-medium italic">
          * Niektóre produkty (np. baza węglowodanowa) zostały ukryte ze względu na dietę Keto.
        </p>
      )}
    </div>
  );
}
