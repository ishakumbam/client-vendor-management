import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import AIChat from './AIChat';

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      <AIChat />
    </div>
  );
}

