import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Star, Bookmark, Play, Info } from "lucide-react";
import { Movie } from "../types";
import { cn } from "../lib/utils";

interface MovieCardProps {
  key?: string | number;
  movie: Movie;
  isFavorite: boolean;
  isInWatchlist: boolean;
  onToggleFavorite: () => void;
  onToggleWatchlist: () => void;
  index: number;
}

export function MovieCard({ 
  movie, 
  isFavorite, 
  isInWatchlist, 
  onToggleFavorite, 
  onToggleWatchlist,
  index 
}: MovieCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.05, 
        y: -10,
        rotateY: 5,
        z: 50,
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)"
      }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="group relative flex-none w-64 md:w-72 h-[450px] rounded-2xl overflow-hidden glass cursor-pointer preserve-3d"
    >
      {/* Background Image with Overlay */}
      <img
        src={movie.posterPath}
        alt={movie.title}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

      {/* Tags */}
      <div className="absolute top-4 left-4 flex gap-2">
        {movie.isAd && (
          <span className="px-2 py-1 text-[10px] uppercase font-bold bg-amber-500 text-black rounded">
            Ad
          </span>
        )}
        <div className="glass px-2 py-1 rounded-md flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-medium">{movie.voteAverage}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 transform translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
          className={cn(
            "p-2 rounded-full glass hover:bg-white/20 transition-colors",
            isFavorite && "text-rose-500 fill-rose-500"
          )}
        >
          <Star className="w-5 h-5" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleWatchlist(); }}
          className={cn(
            "p-2 rounded-full glass hover:bg-white/20 transition-colors",
            isInWatchlist && "text-cyan-400"
          )}
        >
          <Bookmark className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-xl font-bold mb-1 line-clamp-1">{movie.title}</h3>
        <p className="text-xs text-white/60 mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {movie.overview}
        </p>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="flex-1 bg-white text-black py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/90 active:scale-95 transition-all">
            <Play className="w-4 h-4 fill-black" />
            Play
          </button>
          <button className="p-2 glass rounded-lg hover:bg-white/10 active:scale-95 transition-all">
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
