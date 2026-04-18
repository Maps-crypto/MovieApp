import { useState, useEffect } from "react";
import { UserPreferences } from "../types";

const STORAGE_KEY = "cinesphere_prefs";

const DEFAULT_PREFS: UserPreferences = {
  favoriteGenres: ["Sci-Fi", "Action"],
  watchlist: [],
  favorites: [],
  language: "en",
  offlineEnabled: false,
  theme: "dark"
};

export function useStorage() {
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_PREFS;
  });

  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    // Apply theme to document
    if (preferences.theme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, [preferences]);

  const toggleWatchlist = (movieId: string) => {
    setPreferences(prev => ({
      ...prev,
      watchlist: prev.watchlist.includes(movieId)
        ? prev.watchlist.filter(id => id !== movieId)
        : [...prev.watchlist, movieId]
    }));
  };

  const toggleFavorite = (movieId: string) => {
    setPreferences(prev => ({
      ...prev,
      favorites: prev.favorites.includes(movieId)
        ? prev.favorites.filter(id => id !== movieId)
        : [...prev.favorites, movieId]
    }));
  };

  const updateLanguage = (lang: string) => {
    setPreferences(prev => ({ ...prev, language: lang }));
  };

  const toggleOffline = () => {
    setPreferences(prev => {
      const newVal = !prev.offlineEnabled;
      // Simulate sync when toggling BACK TO ONLINE (turning offline capability off)
      // or simply sync whenever toggle state changes as requested
      if (!newVal) {
        setIsSyncing(true);
        setTimeout(() => setIsSyncing(false), 2000);
      }
      return { ...prev, offlineEnabled: newVal };
    });
  };

  const toggleTheme = () => {
    setPreferences(prev => ({ ...prev, theme: prev.theme === "dark" ? "light" : "dark" }));
  };

  return {
    preferences,
    isSyncing,
    toggleWatchlist,
    toggleFavorite,
    updateLanguage,
    toggleOffline,
    toggleTheme
  };
}
