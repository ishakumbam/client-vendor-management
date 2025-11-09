import { motion } from 'framer-motion';
import { CheckCircle, Clock, AlertCircle, FileText, User, Shield } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Activity {
  id: string;
  type: 'completed' | 'pending' | 'alert' | 'document' | 'user' | 'security';
  title: string;
  description: string;
  timestamp: Date | string;
  user?: string;
}

interface ActivityFeedProps {
  activities?: Activity[];
}

const defaultActivities: Activity[] = [
  {
    id: '1',
    type: 'completed',
    title: 'Onboarding Completed',
    description: 'Tech Solutions Ltd onboarding has been completed successfully',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    user: 'Admin User',
  },
  {
    id: '2',
    type: 'document',
    title: 'Document Uploaded',
    description: 'Business license document uploaded for Acme Corporation',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    user: 'Manager User',
  },
  {
    id: '3',
    type: 'pending',
    title: 'Approval Required',
    description: 'Global Services Inc requires your approval',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    user: 'System',
  },
  {
    id: '4',
    type: 'alert',
    title: 'Risk Alert',
    description: 'High risk score detected for new vendor application',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    user: 'System',
  },
  {
    id: '5',
    type: 'user',
    title: 'New User Registered',
    description: 'A new user has joined the platform',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    user: 'System',
  },
];

const iconMap = {
  completed: CheckCircle,
  pending: Clock,
  alert: AlertCircle,
  document: FileText,
  user: User,
  security: Shield,
};

const colorMap = {
  completed: 'text-emerald-500 bg-emerald-50',
  pending: 'text-amber-500 bg-amber-50',
  alert: 'text-rose-500 bg-rose-50',
  document: 'text-cyan-500 bg-cyan-50',
  user: 'text-blue-500 bg-blue-50',
  security: 'text-purple-500 bg-purple-50',
};

export default function ActivityFeed({ activities = defaultActivities }: ActivityFeedProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)] border border-white/50"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-800">Recent Activity</h3>
        <span className="text-xs text-slate-500">Live</span>
      </div>
      
      <div className="space-y-4 max-h-[500px] overflow-y-auto">
        {activities.map((activity, index) => {
          const Icon = iconMap[activity.type];
          const colors = colorMap[activity.type];
          const timestamp = typeof activity.timestamp === 'string' 
            ? new Date(activity.timestamp) 
            : activity.timestamp;

          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
              className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50/50 transition-colors group"
            >
              <div className={`${colors} p-2 rounded-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 mb-1">{activity.title}</p>
                <p className="text-xs text-slate-500 mb-2">{activity.description}</p>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{formatDistanceToNow(timestamp, { addSuffix: true })}</span>
                  {activity.user && (
                    <>
                      <span>•</span>
                      <span>{activity.user}</span>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

