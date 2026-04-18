export interface Movie {
  id: string;
  title: string;
  overview: string;
  posterPath: string;
  backdropPath: string;
  releaseDate: string;
  voteAverage: number;
  genres: string[];
  isAd?: boolean; // For filtering ad demonstrations
}

export interface UserPreferences {
  favoriteGenres: string[];
  watchlist: string[];
  favorites: string[];
  language: string;
  offlineEnabled: boolean;
  theme: "dark" | "light";
}

export interface RecommendationResponse {
  movies: Partial<Movie>[];
  explanation: string;
}
