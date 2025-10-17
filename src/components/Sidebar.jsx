import { useMemo } from 'react';
import { format } from 'date-fns';
import { Filter, TrendingUp, Clock, CheckCircle, XCircle, Calendar } from 'lucide-react';
import { statusColors, getStatusLabel, getUpcomingInterviews, getOfferDeadlines } from '../data/mockData';

const Sidebar = ({ applications, statusFilter, setStatusFilter, viewMode, setViewMode }) => {
  const stats = useMemo(() => {
    const total = applications.length;
    const byStatus = applications.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1;
      return acc;
    }, {});
    
    return {
      total,
      applied: byStatus.applied || 0,
      phoneScreen: byStatus['phone-screen'] || 0,
      technical: byStatus.technical || 0,
      onsite: byStatus.onsite || 0,
      offers: byStatus.offer || 0,
      rejected: byStatus.rejected || 0,
      responseRate: total > 0 ? Math.round(((total - (byStatus.applied || 0)) / total) * 100) : 0,
    };
  }, [applications]);

  const upcomingInterviews = getUpcomingInterviews();
  const offerDeadlines = getOfferDeadlines();

  const statuses = ['all', 'applied', 'phone-screen', 'technical', 'onsite', 'offer', 'rejected'];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      {/* View Toggle */}
      <div>
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-gray-800">
          <Calendar className="w-5 h-5" />
          View Mode
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('week')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              viewMode === 'week'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            This Week
          </button>
          <button
            onClick={() => setViewMode('month')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              viewMode === 'month'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            This Month
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div>
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-gray-800">
          <TrendingUp className="w-5 h-5" />
          Quick Stats
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700">Total Applications</span>
            <span className="font-bold text-xl text-blue-600">{stats.total}</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <span className="text-gray-700">Response Rate</span>
            <span className="font-bold text-xl text-green-600">{stats.responseRate}%</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
            <span className="text-gray-700">Active Interviews</span>
            <span className="font-bold text-xl text-purple-600">
              {stats.phoneScreen + stats.technical + stats.onsite}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-amber-50 rounded-lg">
            <span className="text-gray-700">Offers</span>
            <span className="font-bold text-xl text-amber-600">{stats.offers}</span>
          </div>
        </div>
      </div>

      {/* Status Filter */}
      <div>
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-gray-800">
          <Filter className="w-5 h-5" />
          Filter by Status
        </h3>
        <div className="space-y-2">
          {statuses.map(status => {
            const count = status === 'all' 
              ? stats.total 
              : applications.filter(app => app.status === status).length;
            
            return (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                  statusFilter === status
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="flex items-center gap-2">
                  {status !== 'all' && (
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: statusColors[status] }}
                    />
                  )}
                  {getStatusLabel(status === 'all' ? 'All' : status)}
                </span>
                <span className="font-semibold">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Upcoming Interviews */}
      {upcomingInterviews.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-gray-800">
            <Clock className="w-5 h-5" />
            Upcoming Interviews
          </h3>
          <div className="space-y-2">
            {upcomingInterviews.map(app => (
              <div
                key={app.id}
                className="p-3 bg-purple-50 border border-purple-200 rounded-lg"
              >
                <div className="font-semibold text-purple-900">{app.company}</div>
                <div className="text-sm text-purple-700">{getStatusLabel(app.status)}</div>
                <div className="text-xs text-purple-600 mt-1">
                  {format(new Date(app.interviewDate), 'MMM d, yyyy')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Offer Deadlines */}
      {offerDeadlines.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-gray-800">
            <CheckCircle className="w-5 h-5" />
            Offer Deadlines
          </h3>
          <div className="space-y-2">
            {offerDeadlines.map(app => (
              <div
                key={app.id}
                className="p-3 bg-green-50 border border-green-200 rounded-lg"
              >
                <div className="font-semibold text-green-900">{app.company}</div>
                <div className="text-sm text-green-700">{app.role}</div>
                <div className="text-xs text-green-600 mt-1 font-semibold">
                  Due: {format(new Date(app.offerDeadline), 'MMM d, yyyy')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
