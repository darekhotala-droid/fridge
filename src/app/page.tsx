import Image from "next/image";
import Uploader from "@/components/Uploader";
import CabinetPrompt from "@/components/CabinetPrompt";
import ProductList from "@/components/ProductList";
import DietToggle from "@/components/DietToggle";
import { Sparkles, Utensils } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen font-[family-name:var(--font-geist-sans)]">
      <header className="p-8 border-b border-zinc-100 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-2xl shadow-lg">
              <Utensils size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-black italic tracking-tighter text-zinc-900 dark:text-white">
                FridgeVibe <span className="text-zinc-400 dark:text-zinc-600">v2.0</span>
              </h1>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Wyciśnij maksimum z kuchni</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full shadow-lg shadow-blue-500/20 cursor-default">
            <Sparkles size={16} fill="white" />
            <span className="text-xs font-black uppercase tracking-widest">PRO MODE</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        <section>
          <DietToggle />
        </section>

        <section id="scanner">
          <Uploader />
          <CabinetPrompt />
        </section>

        <section id="inventory">
          <ProductList />
        </section>

        <section id="empty-state" className="mt-20 text-center py-20 px-10 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
          <div className="flex justify-center mb-6">
            <div className="p-6 bg-zinc-100 dark:bg-zinc-900/50 rounded-full text-zinc-400">
              <Sparkles size={48} />
            </div>
          </div>
          <h4 className="text-xl font-bold text-zinc-400 dark:text-zinc-600 italic">Gotowy na skan?</h4>
          <p className="text-sm text-zinc-400 dark:text-zinc-600 max-w-sm mx-auto mt-2">
            Wgraj zdjęcia, aby AI pomogło Ci zarządzać zapasami i zaproponowało idealne przepisy zero-waste.
          </p>
        </section>
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-20 text-center border-t border-zinc-100 dark:border-zinc-800 mt-20">
        <p className="text-xs text-zinc-400 font-medium uppercase tracking-widest">
          © 2026 FridgeVibe Labs • Made for Zero Waste Chefs
        </p>
      </footer>
    </div>
  );
}
