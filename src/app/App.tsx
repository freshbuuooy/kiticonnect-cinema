import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { SeatsPage } from './components/SeatsPage';
import { ProfilePage } from './components/ProfilePage';
import { SearchPage } from './components/SearchPage';
import { CartPage } from './components/CartPage';
import { LoginPage } from './components/LoginPage';
import { useState, useMemo } from 'react';
import { AuthProvider } from './auth';

export interface CartItem {
  movieId: number;
  movieTitle: string;
  seats: string[];
  showtime: string;
  price: number;
}

export type SeatMap = { [movieId: number]: string[] };

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Generate random unavailable seats for each movie once on mount
  const seatMaps = useMemo(() => {
    const maps: SeatMap = {};
    const movieIds = [1, 2, 3, 4, 5, 6];
    
    movieIds.forEach(id => {
      const randomCount = Math.floor(Math.random() * 12) + 5; // 5-16 random occupied seats
      const unavailableSet = new Set<string>();
      const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
      
      while (unavailableSet.size < randomCount) {
        const row = rows[Math.floor(Math.random() * rows.length)];
        const seat = Math.floor(Math.random() * 8) + 1;
        unavailableSet.add(`${row}${seat}`);
      }
      
      maps[id] = Array.from(unavailableSet);
    });
    
    return maps;
  }, []);

  const addToCart = (item: CartItem) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[var(--porcelain)]">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route 
              path="/seats/:movieId" 
              element={<SeatsPage cart={cart} addToCart={addToCart} seatMaps={seatMaps} />} 
            />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route 
              path="/cart" 
              element={<CartPage cart={cart} removeFromCart={removeFromCart} />} 
            />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
