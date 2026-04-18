/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { Header } from "./components/Header";
import { AIAssistant } from "./components/AIAssistant";
import HomePage from "./pages/HomePage";
import MovieDetails from "./pages/MovieDetails";
import { useStorage } from "./hooks/useStorage";
import "./lib/i18n";
import { cn } from "./lib/utils";

export default function App() {
  const { preferences, isSyncing, updateLanguage, toggleOffline, toggleTheme } = useStorage();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filterAds, setFilterAds] = useState(true);
  const [funMode, setFunMode] = useState(false);

  const aiContext = `User is interested in: ${preferences.favoriteGenres.join(", ")}. 
  Watchlist: ${preferences.watchlist.join(", ")}. 
  Favorites: ${preferences.favorites.join(", ")}. 
  Theme: ${preferences.theme}. 
  Language: ${preferences.language}.`;

  return (
    <div className={cn("min-h-screen relative flex flex-col", funMode && "animate-pulse-slow")}>
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery}
        language={preferences.language}
        setLanguage={updateLanguage}
        offlineEnabled={preferences.offlineEnabled}
        onToggleOffline={toggleOffline}
        theme={preferences.theme}
        onToggleTheme={toggleTheme}
      />

      <AIAssistant context={aiContext} />

      <AnimatePresence>
        {isSyncing && (
          <motion.div 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] glass px-6 py-3 rounded-2xl flex items-center gap-4 shadow-2xl"
          >
            <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            <span className="font-bold tracking-tight">Syncing your cinematic world...</span>
          </motion.div>
        )}
      </AnimatePresence>

      <Routes>
        <Route 
          path="/" 
          element={
            <HomePage 
              searchQuery={searchQuery}
              funMode={funMode}
              setFunMode={setFunMode}
              filterAds={filterAds}
              setFilterAds={setFilterAds}
            />
          } 
        />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>

      {/* Global Footer info - shared across pages if desired, or keep in App */}
      <footer className="mt-auto py-12 px-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 max-w-[1800px] mx-auto w-full">
        <div className="flex items-center gap-2 opacity-50">
          <ShieldCheck className={cn("w-5 h-5", preferences.theme === 'dark' ? "text-accent" : "text-blue-600")} />
          <span className="text-sm font-medium">Data Privacy & Security Guaranteed</span>
        </div>
        <div className="flex gap-8 text-sm font-medium opacity-40">
          <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Terms of Service</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Help Center</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Feedback</a>
        </div>
        <p className="text-xs opacity-20">© 2026 CineSphere Global. Concurrent Users Ready.</p>
      </footer>

      {/* Background Ambience Fixes */}
      <div className={cn("fixed inset-0 pointer-events-none -z-10 bg-black/40 backdrop-blur-[2px]", preferences.theme === 'light' && "bg-white/10")} />
      
      {/* Impressive Floating Elements */}
      <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 100, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-accent/20 blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            x: [0, -150, 0],
            y: [0, 100, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 -right-20 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full"
        />
      </div>
    </div>
  );
}


