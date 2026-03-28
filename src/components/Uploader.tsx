'use client';

import React, { useState } from 'react';
import { Camera, X, UploadCloud, Loader2 } from 'lucide-react';
import { useFridge } from '@/context/FridgeContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Uploader() {
  const { addIngredient, setCabinetQuestions, setIsScanning, isScanning } = useFridge();
  const [photos, setPhotos] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (photos.length + files.length > 3) {
      setError("Możesz dodać maksymalnie 3 zdjęcia (lodówka, zamrażarka, szafka).");
      return;
    }
    setError(null);

    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
    setError(null);
  };

  const startScan = async () => {
    if (photos.length === 0) {
      setError("Dodaj przynajmniej jedno zdjęcie.");
      return;
    }

    setIsScanning(true);
    setError(null);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ images: photos })
      });

      const data = await response.json();

      if (data.error) throw new Error(data.error);

      // Successfully scanned
      data.items.forEach((item: string) => {
        addIngredient(item, 'scan');
      });

      setCabinetQuestions(data.cabinetQuestions || []);
    } catch (err: any) {
      setError("Wystąpił błąd podczas skanowania: " + err.message);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-xl border border-zinc-100 dark:border-zinc-800">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 italic">Multi-Photo Scan</h2>
        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-full uppercase tracking-wider">v2.0 PRO</span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <AnimatePresence>
          {photos.map((photo, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative aspect-square rounded-2xl overflow-hidden border-2 border-zinc-200 dark:border-zinc-800 group"
            >
              <img src={photo} alt={`Scan ${i}`} className="w-full h-full object-cover" />
              <button 
                onClick={() => removePhoto(i)}
                className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {photos.length < 3 && !isScanning && (
          <label className="aspect-square rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all group">
            <UploadCloud size={32} className="text-zinc-400 group-hover:text-blue-500 mb-2" />
            <span className="text-xs text-zinc-500 font-medium">Dodaj foto</span>
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleFileChange} />
          </label>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-sm mb-4 px-4 py-2 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-100 dark:border-red-900/30">
          {error}
        </p>
      )}

      <button
        onClick={startScan}
        disabled={isScanning || photos.length === 0}
        className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-zinc-200 dark:shadow-none"
      >
        {isScanning ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Analizuję Twoją kuchnię...
          </>
        ) : (
          <>
            <Camera size={20} />
            Skanuj Zapasy ({photos.length}/3)
          </>
        )}
      </button>
      
      <p className="text-center mt-4 text-xs text-zinc-500 dark:text-zinc-400 italic">
        Wgraj zdjęcia lodówki, zamrażarki i szafki naraz, aby AI zobaczyło wszystko!
      </p>
    </div>
  );
}
