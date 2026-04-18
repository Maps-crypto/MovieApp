import { Movie } from "../types";

// Mock data for demonstration
const MOCK_MOVIES: Movie[] = [
  {
    id: "1",
    title: "Inception",
    overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    posterPath: "https://picsum.photos/seed/inception/400/600",
    backdropPath: "https://picsum.photos/seed/inception-bg/1200/800",
    releaseDate: "2010-07-16",
    voteAverage: 8.8,
    genres: ["Sci-Fi", "Action", "Adventure"]
  },
  {
    id: "2",
    title: "The Dark Knight",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    posterPath: "https://picsum.photos/seed/darkknight/400/600",
    backdropPath: "https://picsum.photos/seed/darkknight-bg/1200/800",
    releaseDate: "2008-07-18",
    voteAverage: 9.0,
    genres: ["Action", "Crime", "Drama"]
  },
  {
    id: "3",
    title: "Interstellar",
    overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    posterPath: "https://picsum.photos/seed/interstellar/400/600",
    backdropPath: "https://picsum.photos/seed/interstellar-bg/1200/800",
    releaseDate: "2014-11-07",
    voteAverage: 8.6,
    genres: ["Adventure", "Drama", "Sci-Fi"]
  },
  {
    id: "ad-1",
    title: "Buy This Popcorn!",
    overview: "Limited time offer: Get 50% off on all cinema snacks. Tap to see locations near you.",
    posterPath: "https://picsum.photos/seed/popcorn/400/600",
    backdropPath: "https://picsum.photos/seed/popcorn-bg/1200/800",
    releaseDate: "2024-01-01",
    voteAverage: 0,
    genres: ["Commercial"],
    isAd: true
  },
  {
    id: "4",
    title: "Pulp Fiction",
    overview: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    posterPath: "https://picsum.photos/seed/pulp/400/600",
    backdropPath: "https://picsum.photos/seed/pulp-bg/1200/800",
    releaseDate: "1994-10-14",
    voteAverage: 8.9,
    genres: ["Crime", "Drama"]
  }
];

export async function fetchTrendingMovies(): Promise<Movie[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return MOCK_MOVIES;
}

export async function searchMovies(query: string): Promise<Movie[]> {
  await new Promise(resolve => setTimeout(resolve, 300));
  return MOCK_MOVIES.filter(m => 
    m.title.toLowerCase().includes(query.toLowerCase()) ||
    m.overview.toLowerCase().includes(query.toLowerCase())
  );
}

export async function getMovieById(id: string): Promise<Movie | null> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return MOCK_MOVIES.find(m => m.id === id) || null;
}
