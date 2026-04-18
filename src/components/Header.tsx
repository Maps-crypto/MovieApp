import { Search, Bell, Film, Globe, WifiOff, Wifi, Sun, Moon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { cn } from "../lib/utils";
import { Link } from "react-router-dom";

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  language: string;
  setLanguage: (l: string) => void;
  offlineEnabled: boolean;
  onToggleOffline: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function Header({ 
  searchQuery, 
  setSearchQuery, 
  language, 
  setLanguage,
  offlineEnabled,
  onToggleOffline,
  theme,
  onToggleTheme
}: HeaderProps) {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const next = language === "en" ? "es" : "en";
    setLanguage(next);
    i18n.changeLanguage(next);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between glass border-b-0 bg-transparent">
      <div className="flex items-center gap-8">
        <Link to="/">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-all",
              theme === 'dark' ? "bg-accent shadow-accent/20" : "bg-blue-600 shadow-blue-500/20"
            )}>
              <Film className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">CineSphere</span>
          </motion.div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          <a href="#" className="font-medium opacity-60 hover:opacity-100 transition-opacity">{t('trending')}</a>
          <a href="#" className="font-medium opacity-60 hover:opacity-100 transition-opacity">{t('watchlist')}</a>
          <a href="#" className="font-medium opacity-60 hover:opacity-100 transition-opacity">Movies</a>
        </nav>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        {/* Offline Toggle */}
        <div className="hidden xl:flex items-center gap-3 glass px-4 py-2 rounded-full">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Offline Mode</span>
          <button 
            onClick={onToggleOffline}
            className={cn(
              "relative w-10 h-5 rounded-full transition-colors duration-200",
              offlineEnabled ? (theme === 'dark' ? "bg-accent" : "bg-blue-600") : "bg-zinc-500/20"
            )}
          >
            <motion.div 
              animate={{ x: offlineEnabled ? 22 : 2 }}
              className="absolute top-1 left-0 w-3 h-3 bg-white rounded-full shadow-sm"
            />
          </button>
          {offlineEnabled ? <Wifi className={cn("w-4 h-4", theme === 'dark' ? "text-accent" : "text-blue-600")} /> : <WifiOff className="w-4 h-4 opacity-20" />}
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={onToggleTheme}
          className="p-2.5 rounded-xl glass hover:bg-white/10 transition-all active:scale-90"
        >
          {theme === "dark" ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
        </button>

        <div className="relative group hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40 group-focus-within:opacity-100 transition-opacity" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('search_placeholder')}
            className={cn(
              "pl-10 pr-4 py-2 bg-zinc-500/5 border border-transparent rounded-full w-40 focus:w-64 focus:bg-zinc-500/10 focus:border-zinc-500/20 focus:outline-none transition-all duration-500",
              theme === 'light' && "bg-black/5"
            )}
          />
        </div>

        <button 
          onClick={toggleLanguage}
          className="p-2.5 rounded-xl glass flex items-center gap-2 hover:bg-white/10 transition-all"
        >
          <Globe className="w-5 h-5 opacity-60" />
          <span className="text-[10px] font-black uppercase tracking-widest">{language}</span>
        </button>

        <div className="w-10 h-10 rounded-full glass border border-zinc-500/20 flex items-center justify-center cursor-pointer hover:scale-110 transition-all overflow-hidden p-0.5">
          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Eddie`} alt="Avatar" className="w-full h-full object-cover rounded-full" />
        </div>
      </div>
    </header>
  );
}
