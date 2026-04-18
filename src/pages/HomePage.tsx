import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { ShieldCheck, Zap, LayoutGrid, Info, Play } from "lucide-react";
import { MovieCard } from "../components/MovieCard";
import { RecommendationSection } from "../components/RecommendationSection";
import { fetchTrendingMovies, searchMovies } from "../services/movieService";
import { useStorage } from "../hooks/useStorage";
import { Movie } from "../types";
import { cn } from "../lib/utils";

interface HomePageProps {
  searchQuery: string;
  funMode: boolean;
  setFunMode: (v: boolean) => void;
  filterAds: boolean;
  setFilterAds: (v: boolean) => void;
}

export default function HomePage({ searchQuery, funMode, setFunMode, filterAds, setFilterAds }: HomePageProps) {
  const { t } = useTranslation();
  const { preferences, toggleWatchlist, toggleFavorite } = useStorage();
  
  const [trending, setTrending] = useState<Movie[]>([]);
  const [searchResults, setSearchResults] = useState<Movie[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      const data = await fetchTrendingMovies();
      setTrending(data);
      setLoading(false);
    }
    init();
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchQuery.trim()) {
        const results = await searchMovies(searchQuery);
        setSearchResults(results);
      } else {
        setSearchResults(null);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const displayedMovies = useMemo(() => {
    const source = searchResults || trending;
    return filterAds ? source.filter(m => !m.isAd) : source;
  }, [searchResults, trending, filterAds]);

  return (
    <main className="pt-32 pb-20 px-6 max-w-[1800px] mx-auto">
      {/* Hero Section */}
      {!searchQuery && (
        <motion.section 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative h-[60vh] rounded-[40px] overflow-hidden mb-12 group"
        >
          <div className="absolute inset-0">
            <img 
              src="https://picsum.photos/seed/hero/1920/1080" 
              alt="Featured" 
              className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
          </div>
          
          <div className="relative h-full flex flex-col justify-center px-12 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="glass px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-accent border-accent/20">
                  Featured Choice
                </span>
              </div>
              <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 text-gradient drop-shadow-2xl">
                Explore Infinite <span className="text-accent italic">Stories</span>
              </h1>
              <p className="text-lg text-white/70 mb-8 leading-relaxed">
                CineSphere uses advanced AI to learn your preferences and filter out the noise, 
                bringing you the most immersive movie experience globally.
              </p>
              <div className="flex items-center gap-4">
                <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-accent hover:text-white transition-all transform active:scale-95">
                  Start Watching Now
                </button>
                <button className="glass px-8 py-4 rounded-2xl font-bold border-white/10 hover:bg-white/10 transition-all">
                  View Details
                </button>
              </div>
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Feature Controls */}
      <div className="flex flex-wrap items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold">{searchQuery ? 'Search Results' : t('trending')}</h2>
          <div className="h-6 w-[1px] bg-white/10 mx-2" />
          <button 
            onClick={() => setFilterAds(!filterAds)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm font-medium",
              filterAds ? "bg-accent text-white" : "glass text-white/40"
            )}
          >
            <ShieldCheck className="w-4 h-4" />
            {t('filter_ads')}
          </button>
          <button 
            onClick={() => setFunMode(!funMode)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm font-medium",
              funMode ? "bg-purple-600 text-white shadow-lg shadow-purple-500/20" : "glass text-white/40"
            )}
          >
            <Zap className={cn("w-4 h-4", funMode && "fill-current animate-bounce")} />
            {t('impressive_mode')}
          </button>
        </div>

        <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
          <LayoutGrid className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium">{displayedMovies.length} Titles Available</span>
        </div>
      </div>

      {/* Grid */}
      <div className="relative group perspective-[2000px]">
        <div className="flex overflow-x-auto gap-8 pb-12 hide-scrollbar scroll-smooth">
          {loading ? (
            Array(5).fill(0).map((_, i) => (
              <div key={i} className="flex-none w-72 h-[450px] rounded-2xl glass animate-pulse" />
            ))
          ) : displayedMovies.length > 0 ? (
            displayedMovies.map((movie, idx) => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                index={idx}
                isFavorite={preferences.favorites.includes(movie.id)}
                isInWatchlist={preferences.watchlist.includes(movie.id)}
                onToggleFavorite={() => toggleFavorite(movie.id)}
                onToggleWatchlist={() => toggleWatchlist(movie.id)}
              />
            ))
          ) : (
            <div className="w-full py-20 flex flex-col items-center justify-center glass rounded-[40px] border-dashed">
              <Info className="w-12 h-12 text-white/20 mb-4" />
              <p className="text-xl text-white/40">{t('no_results')}</p>
            </div>
          )}
        </div>
      </div>

      {/* AI Recommendations */}
      {!searchQuery && (
        <RecommendationSection 
          preferences={preferences.favoriteGenres}
          watchlist={preferences.watchlist}
          favorites={preferences.favorites}
          toggleFavorite={toggleFavorite}
          toggleWatchlist={toggleWatchlist}
        />
      )}
    </main>
  );
}
