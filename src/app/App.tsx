import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { SeatsPage } from './components/SeatsPage';
import { ProfilePage } from './components/ProfilePage';
import { SearchPage } from './components/SearchPage';
import { CartPage } from './components/CartPage';
import { useState } from 'react';

export interface CartItem {
  movieId: number;
  movieTitle: string;
  seats: string[];
  showtime: string;
  price: number;
}

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[var(--porcelain)]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route 
            path="/seats/:movieId" 
            element={<SeatsPage cart={cart} addToCart={addToCart} />} 
          />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route 
            path="/cart" 
            element={<CartPage cart={cart} removeFromCart={removeFromCart} />} 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
