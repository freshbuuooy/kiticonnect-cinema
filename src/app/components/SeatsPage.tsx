import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CartItem } from '../App';

interface SeatsPageProps {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
}

const movies = [
  { id: 1, title: 'Cosmic Journey', price: 12 },
  { id: 2, title: 'Mystery Island', price: 10 },
  { id: 3, title: 'Love in Paris', price: 11 },
  { id: 4, title: 'The Last Stand', price: 13 },
  { id: 5, title: 'Comedy Night', price: 9 },
  { id: 6, title: 'Horror House', price: 12 },
];

// Generate seat layout - rows A-H, seats 1-8
const generateSeats = () => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 8;
  const unavailableSeats = ['B3', 'B4', 'C5', 'D2', 'D6', 'E4', 'E5', 'F3'];
  
  return rows.map(row => ({
    row,
    seats: Array.from({ length: seatsPerRow }, (_, i) => ({
      number: i + 1,
      id: `${row}${i + 1}`,
      available: !unavailableSeats.includes(`${row}${i + 1}`),
    })),
  }));
};

export function SeatsPage({ cart, addToCart }: SeatsPageProps) {
  const navigate = useNavigate();
  const { movieId } = useParams();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  
  const movie = movies.find(m => m.id === Number(movieId));
  const seatLayout = generateSeats();

  if (!movie) {
    return <div>Movie not found</div>;
  }

  const toggleSeat = (seatId: string, available: boolean) => {
    if (!available) return;
    
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleBooking = () => {
    if (selectedSeats.length === 0) return;
    
    addToCart({
      movieId: movie.id,
      movieTitle: movie.title,
      seats: selectedSeats,
      showtime: '7:00 PM',
      price: movie.price * selectedSeats.length,
    });
    
    navigate('/cart');
  };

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
          <h1>{movie.title}</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4">
        {/* Screen */}
        <div className="mb-8">
          <div className="h-1 bg-gradient-to-r from-transparent via-[var(--teal-dark)] to-transparent mb-2"></div>
          <p className="text-center text-sm text-gray-600">SCREEN</p>
        </div>

        {/* Seat Layout */}
        <div className="mb-6">
          {seatLayout.map(({ row, seats }) => (
            <div key={row} className="flex items-center justify-center gap-1 mb-2">
              <span className="w-6 text-center text-sm text-gray-600">{row}</span>
              {seats.map(seat => (
                <button
                  key={seat.id}
                  onClick={() => toggleSeat(seat.id, seat.available)}
                  disabled={!seat.available}
                  className={`
                    w-8 h-8 rounded-t-lg text-xs transition-all
                    ${seat.available
                      ? selectedSeats.includes(seat.id)
                        ? 'bg-[var(--teal-dark)] text-white scale-110'
                        : 'bg-[var(--seat-available)] text-white hover:scale-110'
                      : 'bg-[var(--seat-unavailable)] text-white opacity-50 cursor-not-allowed'
                    }
                  `}
                >
                  {seat.number}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-6 p-4 bg-white rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[var(--seat-available)] rounded-t-lg"></div>
            <span className="text-sm">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[var(--seat-unavailable)] rounded-t-lg"></div>
            <span className="text-sm">Booked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[var(--teal-dark)] rounded-t-lg"></div>
            <span className="text-sm">Selected</span>
          </div>
        </div>

        {/* Booking Summary */}
        {selectedSeats.length > 0 && (
          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-[var(--charcoal)] mb-2">Selected Seats</h3>
            <p className="text-sm text-gray-600 mb-3">
              {selectedSeats.sort().join(', ')}
            </p>
            <div className="flex justify-between items-center">
              <span className="text-lg">
                Total: ${movie.price * selectedSeats.length}
              </span>
              <span className="text-sm text-gray-600">
                {selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''}
              </span>
            </div>
          </div>
        )}

        {/* Book Button */}
        <button
          onClick={handleBooking}
          disabled={selectedSeats.length === 0}
          className={`
            w-full py-4 rounded-lg transition-all
            ${selectedSeats.length > 0
              ? 'bg-[var(--teal-dark)] text-white hover:bg-[var(--teal-light)] hover:text-[var(--charcoal)]'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          {selectedSeats.length > 0 
            ? `Book ${selectedSeats.length} Seat${selectedSeats.length > 1 ? 's' : ''}`
            : 'Select Seats to Continue'
          }
        </button>
      </div>
    </div>
  );
}
