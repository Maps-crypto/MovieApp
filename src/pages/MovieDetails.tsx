import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Star, Clock, Calendar, Check, Plus, Play } from "lucide-react";
import { getMovieById } from "../services/movieService";
import { Movie } from "../types";
import { useStorage } from "../hooks/useStorage";
import { cn } from "../lib/utils";

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const { preferences, toggleWatchlist, toggleFavorite } = useStorage();

  useEffect(() => {
    async function load() {
      if (id) {
        const data = await getMovieById(id);
        setMovie(data);
      }
      setLoading(false);
    }
    load();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-3xl font-bold">Movie not found</h2>
        <button 
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-accent rounded-full font-bold"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  const isFavorite = preferences.favorites.includes(movie.id);
  const isInWatchlist = preferences.watchlist.includes(movie.id);

  return (
    <div className="min-h-screen pb-20">
      {/* Backdrop Section */}
      <div className="relative h-[70vh] w-full">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img 
            src={movie.backdropPath} 
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0502] via-[#0a0502]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0502] via-transparent to-transparent" />
        </motion.div>

        {/* Header Overlay */}
        <div className="absolute top-8 left-8 z-20">
          <button 
            onClick={() => navigate(-1)}
            className="p-3 glass rounded-full hover:bg-white/20 transition-all flex items-center gap-2 group"
          >
            <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            <span className="pr-2 font-bold">Back</span>
          </button>
        </div>

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 glass px-3 py-1 rounded-full text-yellow-500 font-bold border-yellow-500/20">
                <Star className="w-4 h-4 fill-current" />
                {movie.voteAverage}
              </div>
              <div className="h-4 w-[1px] bg-white/20" />
              <div className="text-white/60 font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {movie.releaseDate.split('-')[0]}
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 text-gradient">
              {movie.title}
            </h1>

            <div className="flex flex-wrap gap-2 mb-10">
              {movie.genres.map(genre => (
                <span key={genre} className="glass px-4 py-1.5 rounded-full text-sm font-semibold border-white/5">
                  {genre}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-black px-10 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-accent hover:text-white transition-all transform active:scale-95 shadow-xl shadow-white/5">
                <Play className="w-6 h-6 fill-current" />
                Watch Now
              </button>
              
              <button 
                onClick={() => toggleWatchlist(movie.id)}
                className={cn(
                  "px-8 py-4 rounded-2xl font-bold flex items-center gap-3 border-2 transition-all active:scale-95",
                  isInWatchlist 
                    ? "bg-accent/20 border-accent/40 text-accent" 
                    : "glass border-transparent hover:border-white/20"
                )}
              >
                {isInWatchlist ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                {isInWatchlist ? "In Watchlist" : "Watchlist"}
              </button>

              <button 
                onClick={() => toggleFavorite(movie.id)}
                className={cn(
                  "p-4 rounded-2xl flex items-center justify-center transition-all group",
                  isFavorite ? "text-rose-500 glass" : "glass text-white/40 hover:text-white"
                )}
              >
                <Star className={cn("w-6 h-6", isFavorite && "fill-current")} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Details Sections */}
      <div className="px-8 md:px-16 mt-12 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-16">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-6">Overview</h3>
            <p className="text-xl text-white/70 leading-relaxed font-light">
              {movie.overview}
            </p>
          </div>
          
          <div className="space-y-8">
            <div>
              <h4 className="text-white/40 font-bold uppercase text-xs tracking-widest mb-2">Original Language</h4>
              <p className="font-medium text-lg">English</p>
            </div>
            <div>
              <h4 className="text-white/40 font-bold uppercase text-xs tracking-widest mb-2">Release Date</h4>
              <p className="font-medium text-lg">{movie.releaseDate}</p>
            </div>
            <div>
              <h4 className="text-white/40 font-bold uppercase text-xs tracking-widest mb-2">Runtime</h4>
              <div className="flex items-center gap-2 font-medium text-lg">
                <Clock className="w-5 h-5" />
                148 Minutes
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
