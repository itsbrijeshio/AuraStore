import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { VerticalProvider } from './contexts/VerticalContext';
import { CartProvider } from './contexts/CartContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Bundles from './pages/Bundles';
import Cart from './pages/Cart';
import Admin from './pages/Admin';

export default function App() {
  return (
    <VerticalProvider>
      <CartProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="products" element={<Products />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="bundles" element={<Bundles />} />
              <Route path="cart" element={<Cart />} />
            </Route>
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Router>
      </CartProvider>
    </VerticalProvider>
  );
}
