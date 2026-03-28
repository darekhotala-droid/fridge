'use client';

import React from 'react';
import { useFridge } from '@/context/FridgeContext';
import { HelpCircle, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CabinetPrompt() {
  const { cabinetQuestions, addIngredient, ingredients } = useFridge();

  if (cabinetQuestions.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto mt-8 p-6 bg-amber-50 dark:bg-amber-900/10 rounded-3xl border-2 border-amber-100 dark:border-amber-900/30"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="p-2 bg-amber-200 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-xl">
          <HelpCircle size={24} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-amber-900 dark:text-amber-100 italic">Pytania o szafkę</h3>
          <p className="text-sm text-amber-700 dark:text-amber-400">
            Jako asystent AI, zauważyłem, że masz warzywa i mięso. Czy masz któreś z poniższych, aby stworzyć kompletny posiłek?
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {cabinetQuestions.map((q, idx) => {
            // Extract the product name from a question like "Czy masz ryż?"
            const product = q.replace("Czy masz ", "").replace("?", "").toLowerCase();
            const isAdded = ingredients.some(i => i.name.toLowerCase().includes(product));

            return (
              <motion.button
                key={idx}
                onClick={() => addIngredient(product, 'cabinet')}
                disabled={isAdded}
                whileHover={!isAdded ? { scale: 1.05 } : {}}
                whileTap={!isAdded ? { scale: 0.95 } : {}}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  isAdded 
                    ? 'bg-amber-200 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 opacity-60 cursor-default'
                    : 'bg-white dark:bg-zinc-800 text-amber-900 dark:text-amber-100 shadow-sm hover:shadow-md border border-amber-200 dark:border-amber-900/30'
                }`}
              >
                {isAdded ? <Check size={14} /> : <Plus size={14} />}
                {q}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
      
      <p className="text-[10px] text-amber-600 dark:text-amber-500 mt-4 font-medium uppercase tracking-widest">
        DODAJ DO ZAPASÓW JEDNYM KLIKNIĘCIEM
      </p>
    </motion.div>
  );
}
