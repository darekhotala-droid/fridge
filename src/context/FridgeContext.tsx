'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type DietType = 'Standard' | 'Veggie' | 'Keto' | 'Vegan';

interface Ingredient {
  id: string;
  name: string;
  source: 'scan' | 'manual' | 'cabinet';
}

interface FridgeContextType {
  ingredients: Ingredient[];
  addIngredient: (name: string, source: Ingredient['source']) => void;
  removeIngredient: (id: string) => void;
  diet: DietType;
  setDiet: (diet: DietType) => void;
  cabinetQuestions: string[];
  setCabinetQuestions: (questions: string[]) => void;
  isScanning: boolean;
  setIsScanning: (val: boolean) => void;
  resetScan: () => void;
}

const FridgeContext = createContext<FridgeContextType | undefined>(undefined);

export function FridgeProvider({ children }: { children: ReactNode }) {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [diet, setDiet] = useState<DietType>('Standard');
  const [cabinetQuestions, setCabinetQuestions] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const addIngredient = (name: string, source: Ingredient['source']) => {
    // Avoid duplicates
    if (ingredients.some(i => i.name.toLowerCase() === name.toLowerCase())) return;
    
    setIngredients(prev => [...prev, {
      id: Math.random().toString(36).substr(2, 9),
      name,
      source
    }]);
  };

  const removeIngredient = (id: string) => {
    setIngredients(prev => prev.filter(i => i.id !== id));
  };

  const resetScan = () => {
    setIngredients([]);
    setCabinetQuestions([]);
    setIsScanning(false);
  };

  return (
    <FridgeContext.Provider value={{
      ingredients,
      addIngredient,
      removeIngredient,
      diet,
      setDiet,
      cabinetQuestions,
      setCabinetQuestions,
      isScanning,
      setIsScanning,
      resetScan
    }}>
      {children}
    </FridgeContext.Provider>
  );
}

export function useFridge() {
  const context = useContext(FridgeContext);
  if (context === undefined) {
    throw new Error('useFridge must be used within a FridgeProvider');
  }
  return context;
}
