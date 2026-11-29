import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';
import Header from './Header';
import Footer from './Footer';
import FloatingWidgets from './FloatingWidgets';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <TopBar />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  );
}
