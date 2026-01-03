import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { MovieCard } from './MovieCard';
import { searchMovies, TMDbMovie } from '../tmdb';

export function SearchPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<TMDbMovie[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const delaySearch = setTimeout(async () => {
      setIsSearching(true);
      const results = await searchMovies(searchQuery);
      setSearchResults(results);
      setIsSearching(false);
    }, 500); // Debounce search

    return () => clearTimeout(delaySearch);
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-[var(--porcelain)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[var(--charcoal)] text-white p-4">
        <div className="flex items-center gap-4 max-w-md mx-auto">
          <button 
            onClick={() => navigate('/')}
            className="p-2 hover:bg-[var(--teal-dark)] rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1>Search Movies</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4">
        {/* Search Input */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by title or genre..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white rounded-lg border-2 border-gray-200 focus:border-[var(--teal-dark)] outline-none transition-colors"
          />
        </div>

        {/* Results */}
        {searchQuery && (
          <p className="mb-4 text-sm text-gray-600">
            {isSearching ? 'Searching...' : `Found ${searchResults.length} result${searchResults.length !== 1 ? 's' : ''}`}
          </p>
        )}

        <div className="grid grid-cols-1 gap-4">
          {searchQuery ? (
            searchResults.length > 0 ? (
              searchResults.map((movie) => (
                <MovieCard key={movie.id} movie={movie} posterUrl={movie.posterUrl} />
              ))
            ) : !isSearching ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No movies found</p>
                <p className="text-sm text-gray-400 mt-2">Try a different search term</p>
              </div>
            ) : null
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">Enter a movie title to search</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
