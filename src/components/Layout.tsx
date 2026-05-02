import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import { useVertical } from '../contexts/VerticalContext';

export default function Layout() {
  const { vertical } = useVertical();

  return (
    <div className="min-h-screen flex flex-col" data-vertical={vertical}>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
