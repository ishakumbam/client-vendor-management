import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  FileText,
  BarChart3,
  Settings,
  Shield,
  Upload,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const menuItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/onboardings', icon: Users, label: 'Onboardings' },
  { path: '/documents/upload', icon: Upload, label: 'Upload Documents' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/admin', icon: Settings, label: 'Admin Panel' },
  { path: '/audit', icon: Shield, label: 'Audit Logs' },
];

export default function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();

  const filteredMenuItems = menuItems.filter((item) => {
    if (item.path === '/admin' || item.path === '/audit') {
      return user?.role === 'ADMIN';
    }
    return true;
  });

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="w-72 bg-white/80 backdrop-blur-md border-r border-slate-200/50 shadow-[4px_0_24px_rgba(0,0,0,0.05)] h-screen sticky top-0 flex flex-col"
    >
      {/* Logo Section */}
      <div className="p-6 border-b border-slate-200/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-xl shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-cyan-400 bg-clip-text text-transparent">
              Onboarding Hub
            </h1>
            <p className="text-xs text-slate-500 font-light">Secure & Intelligent</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-1">
          {filteredMenuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <Link
                  to={item.path}
                  className={`group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-50 to-cyan-50/50 text-cyan-700 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50/50 hover:text-slate-800'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-cyan-400 to-cyan-600 rounded-r-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                  <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-600' : 'text-slate-500 group-hover:text-cyan-600'} transition-colors`} />
                  <span className="font-medium text-sm">{item.label}</span>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-auto w-2 h-2 bg-cyan-500 rounded-full"
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200/50">
        <div className="bg-gradient-to-br from-cyan-50/50 to-cyan-100/30 rounded-xl p-4 border border-cyan-200/50">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-cyan-600" />
            <p className="text-xs font-semibold text-cyan-800">AI Powered</p>
          </div>
          <p className="text-xs text-cyan-700/80">
            Intelligent automation at your fingertips
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
