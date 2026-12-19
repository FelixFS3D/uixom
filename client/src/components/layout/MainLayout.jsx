import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const MainLayout = () => (
  <div className="min-h-screen bg-paper text-ink">
    <Navbar />
    <Sidebar />
    <main className="px-5 pb-16 pt-32 sm:px-8 md:ml-60 md:pt-24">
      <Outlet />
    </main>
  </div>
);

export default MainLayout;
