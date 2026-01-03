import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { User, Search, ShoppingCart } from 'lucide-react';
import { MovieCard } from './MovieCard';
import { fetchNowPlayingMovies, TMDbMovie } from '../tmdb';

export function HomePage() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState<TMDbMovie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const fetchedMovies = await fetchNowPlayingMovies();
      if (mounted) {
        setMovies(fetchedMovies);
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[var(--charcoal)] text-white p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <h1>KitiConnect</h1>
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/search')}
              className="p-2 hover:bg-[var(--teal-dark)] rounded-full transition-colors"
            >
              <Search size={24} />
            </button>
            <button 
              onClick={() => navigate('/cart')}
              className="p-2 hover:bg-[var(--teal-dark)] rounded-full transition-colors"
            >
              <ShoppingCart size={24} />
            </button>
            <button 
              onClick={() => navigate('/profile')}
              className="p-2 hover:bg-[var(--teal-dark)] rounded-full transition-colors"
            >
              <User size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto p-4">
        <h2 className="mb-4 text-[var(--charcoal)]">Now Showing</h2>
        
        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading movies...</div>
        ) : movies.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No movies found</div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} posterUrl={movie.posterUrl} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
