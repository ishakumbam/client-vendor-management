import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Users,
  FileText,
  CheckCircle,
  Clock,
  TrendingUp,
  AlertCircle,
  Plus,
  Eye,
  CheckSquare,
  ArrowRight,
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import api from '../lib/api';
import StatCard from '../components/StatCard';
import ActivityFeed from '../components/ActivityFeed';
import InsightsPanel from '../components/InsightsPanel';

interface DashboardStats {
  totalOnboardings: number;
  pendingOnboardings: number;
  completedOnboardings: number;
  totalVendors: number;
  totalTasks: number;
  pendingTasks: number;
  totalDocuments: number;
}

// Mock chart data
const chartData = [
  { name: 'Jan', onboardings: 12, completed: 8 },
  { name: 'Feb', onboardings: 19, completed: 15 },
  { name: 'Mar', onboardings: 15, completed: 12 },
  { name: 'Apr', onboardings: 22, completed: 18 },
  { name: 'May', onboardings: 18, completed: 16 },
  { name: 'Jun', onboardings: 25, completed: 22 },
];

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/analytics/dashboard');
      setStats(response.data.stats);
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
      // Use default values if API fails
      setStats({
        totalOnboardings: 0,
        pendingOnboardings: 0,
        completedOnboardings: 0,
        totalVendors: 0,
        totalTasks: 0,
        pendingTasks: 0,
        totalDocuments: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-cyan-200 border-t-cyan-600 rounded-full"
        />
      </div>
    );
  }

  const statCards = [
    {
      title: 'Active Onboardings',
      value: stats?.totalOnboardings || 0,
      icon: Users,
      color: 'bg-gradient-to-br from-cyan-500 to-cyan-600',
      link: '/onboardings',
      trend: { value: 12, isPositive: true },
    },
    {
      title: 'Pending Approvals',
      value: stats?.pendingOnboardings || 0,
      icon: Clock,
      color: 'bg-gradient-to-br from-amber-500 to-amber-600',
      link: '/onboardings?status=pending',
      trend: { value: 5, isPositive: false },
    },
    {
      title: 'Completed',
      value: stats?.completedOnboardings || 0,
      icon: CheckCircle,
      color: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
      link: '/onboardings?status=completed',
      trend: { value: 18, isPositive: true },
    },
    {
      title: 'Total Vendors',
      value: stats?.totalVendors || 0,
      icon: Users,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
    },
    {
      title: 'Pending Tasks',
      value: stats?.pendingTasks || 0,
      icon: AlertCircle,
      color: 'bg-gradient-to-br from-rose-500 to-rose-600',
      link: '/onboardings',
    },
    {
      title: 'Documents',
      value: stats?.totalDocuments || 0,
      icon: FileText,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600',
    },
  ];

  const quickActions = [
    {
      icon: Plus,
      title: 'Add New Vendor',
      description: 'Create a new vendor onboarding',
      link: '/onboardings',
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: Eye,
      title: 'Review Documents',
      description: 'Review pending document verifications',
      link: '/documents/upload',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: CheckSquare,
      title: 'Approve Requests',
      description: 'Review and approve pending requests',
      link: '/onboardings',
      color: 'from-emerald-500 to-emerald-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30">
      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((card, index) => (
            <StatCard
              key={card.title}
              title={card.title}
              value={card.value}
              icon={card.icon}
              color={card.color}
              link={card.link}
              trend={card.trend}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Charts and Activity Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)] border border-white/50"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-800">Onboarding Trends</h3>
                <p className="text-xs text-slate-500 mt-1">Last 6 months performance</p>
              </div>
              <Link
                to="/analytics"
                className="text-xs text-cyan-600 hover:text-cyan-700 font-medium flex items-center gap-1"
              >
                View All
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorOnboardings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    backdropFilter: 'blur(10px)',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="onboardings"
                  stroke="#06B6D4"
                  strokeWidth={2}
                  fill="url(#colorOnboardings)"
                  name="Total Onboardings"
                />
                <Area
                  type="monotone"
                  dataKey="completed"
                  stroke="#10B981"
                  strokeWidth={2}
                  fill="url(#colorCompleted)"
                  name="Completed"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Insights Panel */}
          <InsightsPanel />
        </div>

        {/* Activity Feed and Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activity Feed */}
          <div className="lg:col-span-2">
            <ActivityFeed />
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)] border border-white/50"
          >
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Quick Actions</h3>
            <div className="space-y-3">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.div
                    key={action.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                  >
                    <Link
                      to={action.link}
                      className="group flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-slate-50 to-white hover:shadow-lg transition-all duration-300 border border-slate-200/50 hover:border-cyan-200"
                    >
                      <div className={`p-3 bg-gradient-to-br ${action.color} rounded-xl shadow-md group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-800 mb-0.5">{action.title}</p>
                        <p className="text-xs text-slate-500">{action.description}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="mt-12 px-6 py-4 border-t border-slate-200/50 bg-white/50 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between text-xs text-slate-500">
          <p>© 2024 Secure & Intelligent Onboarding Hub. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            System Operational
          </p>
        </div>
      </motion.footer>
    </div>
  );
}
