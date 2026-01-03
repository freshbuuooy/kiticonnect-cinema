export interface TMDbMovie {
  id: number;
  title: string;
  genre?: string;
  rating: string;
  duration?: string;
  showtime?: string;
  posterUrl?: string | null;
  poster_path?: string;
  release_date?: string;
  overview?: string;
}

// Debug: expose full env object to help diagnose missing VITE_TMDB_API_KEY
console.log('[TMDb] import.meta.env snapshot:', import.meta.env);

export async function searchMovies(query: string): Promise<TMDbMovie[]> {
  try {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    console.log(`[TMDb] Searching for "${query}", API Key present:`, !!apiKey);
    if (!apiKey) {
      console.error('[TMDb] API key is missing! Add VITE_TMDB_API_KEY to .env file');
      return [];
    }
    if (!query.trim()) return [];
    
    const q = encodeURIComponent(query);
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${q}&language=en-US&page=1&include_adult=false`;
    console.log('[TMDb] Requesting:', url);
    const res = await fetch(url);
    console.log('[TMDb] Response status:', res.status);
    if (!res.ok) {
      console.error(`[TMDb] Request failed with status ${res.status}`);
      return [];
    }
    const data = await res.json();
    console.log('[TMDb] Search results:', data);
    const movies = (data.results || [])
      .filter((m: any) => m.poster_path && m.title)
      .slice(0, 20)
      .map((m: any) => ({
        id: m.id,
        title: m.title,
        rating: (m.vote_average || 0).toFixed(1),
        posterUrl: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : null,
        genre: 'Movie',
        duration: '2h 00min',
        showtime: '7:00 PM',
      }));
    console.log('[TMDb] Parsed search results:', movies);
    return movies;
  } catch (e) {
    console.error('[TMDb] Error searching movies:', e);
    return [];
  }
}

export async function fetchNowPlayingMovies(): Promise<TMDbMovie[]> {
  try {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    console.log('[TMDb] Fetching now playing movies, API Key present:', !!apiKey);
    if (!apiKey) {
      console.error('[TMDb] API key is missing! Add VITE_TMDB_API_KEY to .env file');
      return [];
    }
    const url = `https://api.themoviedb.org/3/movie/now_playing?api_key=${apiKey}&language=en-US&page=1`;
    console.log('[TMDb] Requesting:', url);
    const res = await fetch(url);
    console.log('[TMDb] Response status:', res.status);
    if (!res.ok) {
      console.error(`[TMDb] Request failed with status ${res.status}`);
      return [];
    }
    const data = await res.json();
    console.log('[TMDb] Response data:', data);
    const movies = (data.results || [])
      .filter((m: any) => m.poster_path && m.title)
      .slice(0, 6)
      .map((m: any) => ({
        id: m.id,
        title: m.title,
        rating: (m.vote_average || 0).toFixed(1),
        posterUrl: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : null,
        genre: 'Movie',
        duration: '2h 00min',
        showtime: '7:00 PM',
      }));
    console.log('[TMDb] Parsed movies:', movies);
    return movies;
  } catch (e) {
    console.error('[TMDb] Error fetching now playing movies:', e);
    return [];
  }
}

export async function fetchPosterUrl(title: string): Promise<string | null> {
  try {
    const apiKey = import.meta.env.VITE_TMDB_API_KEY;
    console.log(`[TMDb] Fetching poster for "${title}", API Key present:`, !!apiKey);
    if (!apiKey) {
      console.error('[TMDb] API key is missing! Add VITE_TMDB_API_KEY to .env file');
      return null;
    }
    const q = encodeURIComponent(title);
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${q}&language=en-US&page=1&include_adult=false`;
    console.log(`[TMDb] Requesting:`, url);
    const res = await fetch(url);
    console.log(`[TMDb] Response status for "${title}":`, res.status);
    if (!res.ok) {
      console.error(`[TMDb] Request failed with status ${res.status} for "${title}"`);
      return null;
    }
    const data = await res.json();
    console.log(`[TMDb] Response data for "${title}":`, data);
    const result = data.results && data.results[0];
    if (result && result.poster_path) {
      const posterUrl = `https://image.tmdb.org/t/p/w500${result.poster_path}`;
      console.log(`[TMDb] Found poster for "${title}":`, posterUrl);
      return posterUrl;
    }
    console.warn(`[TMDb] No poster found for "${title}"`);
    return null;
  } catch (e) {
    console.error(`[TMDb] Error fetching poster for "${title}":`, e);
    return null;
  }
}
