import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      "trending": "Trending Now",
      "watchlist": "Watchlist",
      "favorites": "Favorites",
      "search_placeholder": "Search movies, actors...",
      "recommendations": "AI Recommendations",
      "filter_ads": "Hide Spansored Content",
      "language": "Language",
      "no_results": "No movies found matching your search.",
      "ai_thinking": "Gemini is analyzing your taste...",
      "add_to_watchlist": "Add to Watchlist",
      "added": "Added",
      "impressive_mode": "Fun Mode"
    }
  },
  es: {
    translation: {
      "trending": "Tendencias ahora",
      "watchlist": "Lista de seguimiento",
      "favorites": "Favoritos",
      "search_placeholder": "Buscar películas...",
      "recommendations": "Recomendaciones de IA",
      "filter_ads": "Ocultar contenido patrocinado",
      "language": "Idioma",
      "no_results": "No se encontraron películas.",
      "ai_thinking": "Gemini está analizando tu gusto...",
      "add_to_watchlist": "Agregar a la lista",
      "added": "Agregado",
      "impressive_mode": "Modo Diversión"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
