import { useNavigate } from 'react-router-dom';
import { Clock, Star } from 'lucide-react';

interface Movie {
  id: number;
  title: string;
  genre: string;
  rating: string;
  duration: string;
  showtime: string;
  posterUrl?: string | null;
}

interface MovieCardProps {
  movie: Movie;
  posterUrl?: string | null;
}

export function MovieCard({ movie, posterUrl }: MovieCardProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/seats/${movie.id}`, { state: { movie } })}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]"
    >
      {/* Movie Poster */}
      {posterUrl || movie.posterUrl ? (
        <img
          src={posterUrl ?? movie.posterUrl ?? undefined}
          alt={movie.title}
          className="h-40 w-full object-cover"
        />
      ) : (
        <div className="h-40 bg-gradient-to-br from-[var(--teal-dark)] to-[var(--periwinkle)] flex items-center justify-center">
          <span className="text-white text-opacity-50">🎬</span>
        </div>
      )}

      {/* Movie Details */}
      <div className="p-4">
        <h3 className="text-[var(--charcoal)] mb-1">{movie.title}</h3>
        <p className="text-sm text-gray-600 mb-3">{movie.genre}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-700">
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            <span>{movie.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{movie.duration}</span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Showtime:</span>
            <span className="px-3 py-1 bg-[var(--teal-light)] text-[var(--charcoal)] rounded-full">
              {movie.showtime}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
