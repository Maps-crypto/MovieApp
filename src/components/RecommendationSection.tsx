import { useState, useEffect } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { getMovieRecommendations } from "../services/geminiService";
import { MovieCard } from "./MovieCard";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

interface RecommendationSectionProps {
  preferences: string[];
  watchlist: string[];
  favorites: string[];
  toggleFavorite: (id: string) => void;
  toggleWatchlist: (id: string) => void;
}

export function RecommendationSection({ 
  preferences, 
  watchlist, 
  favorites,
  toggleFavorite,
  toggleWatchlist
}: RecommendationSectionProps) {
  const [recommendations, setRecommendations] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    async function load() {
      setLoading(true);
      const res = await getMovieRecommendations(preferences, watchlist);
      setRecommendations(res);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-accent rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold">{t('recommendations')}</h2>
        </div>
      </div>

      {loading ? (
        <div className="h-64 flex flex-col items-center justify-center glass rounded-3xl">
          <Loader2 className="w-8 h-8 text-accent animate-spin mb-4" />
          <p className="text-white/60 animate-pulse">{t('ai_thinking')}</p>
        </div>
      ) : recommendations ? (
        <div>
          <p className="text-white/60 mb-8 max-w-2xl text-lg italic">
            "{recommendations.explanation}"
          </p>
          <div className="flex overflow-x-auto gap-6 pb-6 hide-scrollbar">
            {recommendations.movies.map((movie: any, idx: number) => (
              <MovieCard
                key={movie.title}
                movie={{
                  ...movie,
                  id: `rec-${idx}`,
                  posterPath: `https://picsum.photos/seed/${idx + 100}/400/600`,
                  backdropPath: `https://picsum.photos/seed/${idx + 100}-bg/1200/800`,
                } as any}
                index={idx}
                isFavorite={favorites.includes(`rec-${idx}`)}
                isInWatchlist={watchlist.includes(`rec-${idx}`)}
                onToggleFavorite={() => toggleFavorite(`rec-${idx}`)}
                onToggleWatchlist={() => toggleWatchlist(`rec-${idx}`)}
              />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
