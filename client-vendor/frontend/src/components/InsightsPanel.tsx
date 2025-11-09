import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, AlertTriangle, Lightbulb } from 'lucide-react';

interface Insight {
  id: string;
  type: 'recommendation' | 'alert' | 'trend' | 'tip';
  title: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
}

interface InsightsPanelProps {
  insights?: Insight[];
}

const defaultInsights: Insight[] = [
  {
    id: '1',
    type: 'recommendation',
    title: 'Automation Opportunity',
    message: '3 pending approvals can be auto-approved based on risk scores',
    priority: 'medium',
  },
  {
    id: '2',
    type: 'trend',
    title: 'Performance Trend',
    message: 'Onboarding completion rate increased by 15% this month',
    priority: 'low',
  },
  {
    id: '3',
    type: 'alert',
    title: 'Attention Required',
    message: '2 high-risk vendors need manual review',
    priority: 'high',
  },
  {
    id: '4',
    type: 'tip',
    title: 'Pro Tip',
    message: 'Use bulk upload for faster document processing',
    priority: 'low',
  },
];

const iconMap = {
  recommendation: Sparkles,
  alert: AlertTriangle,
  trend: TrendingUp,
  tip: Lightbulb,
};

const priorityColors = {
  high: 'border-rose-200 bg-rose-50/50',
  medium: 'border-amber-200 bg-amber-50/50',
  low: 'border-cyan-200 bg-cyan-50/50',
};

const iconColors = {
  high: 'text-rose-500',
  medium: 'text-amber-500',
  low: 'text-cyan-500',
};

export default function InsightsPanel({ insights = defaultInsights }: InsightsPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="bg-gradient-to-br from-white/90 to-cyan-50/30 backdrop-blur-md rounded-2xl p-6 shadow-[0_8px_32px_rgba(6,182,212,0.1)] border border-cyan-200/50 relative overflow-hidden"
    >
      {/* Glow effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 rounded-full blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-300/20 rounded-full blur-2xl -z-0" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <Sparkles className="w-5 h-5 text-cyan-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800">AI Insights</h3>
        </div>
        
        <div className="space-y-3">
          {insights.map((insight, index) => {
            const Icon = iconMap[insight.type];
            const colors = priorityColors[insight.priority];
            const iconColor = iconColors[insight.priority];

            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.3 }}
                className={`${colors} border rounded-xl p-4 backdrop-blur-sm hover:shadow-md transition-all group`}
              >
                <div className="flex items-start gap-3">
                  <div className={`${iconColor} p-1.5 rounded-lg bg-white/50 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-800 mb-1">{insight.title}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{insight.message}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

