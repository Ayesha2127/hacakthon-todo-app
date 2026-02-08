import { Task } from '@/lib/types';
import { Circle, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

interface StatsOverviewProps {
  tasks: Task[];
}

export default function StatsOverview({ tasks }: StatsOverviewProps) {
  // Calculate metrics
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const urgent = tasks.filter(t => t.category === 'Urgent' && !t.completed).length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {/* Total Tasks Card */}
      <div className="bg-brand-card rounded-lg p-4 border-2 border-brand-border hover:border-blue-500/50 transition-all group">
        <div className="flex items-center">
          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/30 group-hover:bg-blue-500/20 transition-all">
            <Circle className="h-6 w-6 text-blue-400" />
          </div>
          <h3 className="ml-3 text-sm font-semibold text-gray-300 uppercase tracking-wider">Total</h3>
        </div>
        <p className="mt-3 text-3xl font-bold text-white">{total}</p>
      </div>

      {/* Completed Tasks Card */}
      <div className="bg-brand-card rounded-lg p-4 border-2 border-brand-border hover:border-green-500/50 transition-all group">
        <div className="flex items-center">
          <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/30 group-hover:bg-green-500/20 transition-all">
            <CheckCircle className="h-6 w-6 text-green-400" />
          </div>
          <h3 className="ml-3 text-sm font-semibold text-gray-300 uppercase tracking-wider">Completed</h3>
        </div>
        <p className="mt-3 text-3xl font-bold text-white">{completed}</p>
      </div>

      {/* Pending Tasks Card */}
      <div className="bg-brand-card rounded-lg p-4 border-2 border-brand-border hover:border-yellow-500/50 transition-all group">
        <div className="flex items-center">
          <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30 group-hover:bg-yellow-500/20 transition-all">
            <Clock className="h-6 w-6 text-yellow-400" />
          </div>
          <h3 className="ml-3 text-sm font-semibold text-gray-300 uppercase tracking-wider">Pending</h3>
        </div>
        <p className="mt-3 text-3xl font-bold text-white">{pending}</p>
      </div>

      {/* Urgent Tasks Card */}
      <div className="bg-brand-card rounded-lg p-4 border-2 border-brand-red/50 hover:border-brand-red transition-all group shadow-lg shadow-brand-red/10">
        <div className="flex items-center">
          <div className="p-2 rounded-lg bg-brand-red/20 border border-brand-red/50 group-hover:bg-brand-red/30 transition-all">
            <AlertTriangle className="h-6 w-6 text-brand-red-light" />
          </div>
          <h3 className="ml-3 text-sm font-semibold text-gray-300 uppercase tracking-wider">Urgent</h3>
        </div>
        <p className="mt-3 text-3xl font-bold text-white">{urgent}</p>
      </div>
    </div>
  );
}