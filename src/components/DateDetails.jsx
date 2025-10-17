import { format, isSameDay } from 'date-fns';
import { X, Briefcase, DollarSign, Calendar, Phone, Code, Building, Gift, AlertCircle } from 'lucide-react';
import { statusColors, getStatusLabel } from '../data/mockData';

const DateDetails = ({ date, applications, onClose }) => {
  if (!date) return null;

  const dateApplications = applications.filter(app => 
    isSameDay(new Date(app.applicationDate), date)
  );

  const interviews = applications.filter(app => 
    app.interviewDate && isSameDay(new Date(app.interviewDate), date)
  );

  const offers = applications.filter(app => 
    app.offerDeadline && isSameDay(new Date(app.offerDeadline), date)
  );

  const hasEvents = dateApplications.length > 0 || interviews.length > 0 || offers.length > 0;

  const getStatusIcon = (status) => {
    const icons = {
      applied: Briefcase,
      'phone-screen': Phone,
      technical: Code,
      onsite: Building,
      offer: Gift,
      rejected: AlertCircle,
    };
    return icons[status] || Briefcase;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">{format(date, 'EEEE, MMMM d, yyyy')}</h2>
            <p className="text-blue-100 mt-1">
              {hasEvents 
                ? `${dateApplications.length + interviews.length + offers.length} event(s)`
                : 'No events'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!hasEvents && (
            <div className="text-center py-12 text-gray-500">
              <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No applications or events on this date</p>
            </div>
          )}

          {/* Applications */}
          {dateApplications.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Applications Submitted ({dateApplications.length})
              </h3>
              <div className="space-y-3">
                {dateApplications.map(app => {
                  const StatusIcon = getStatusIcon(app.status);
                  return (
                    <div
                      key={app.id}
                      className="border-l-4 p-4 bg-gray-50 rounded-r-lg hover:shadow-md transition-shadow"
                      style={{ borderColor: statusColors[app.status] }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-bold text-lg text-gray-800">{app.company}</h4>
                          <p className="text-gray-600">{app.role}</p>
                        </div>
                        <div
                          className="px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1"
                          style={{ 
                            backgroundColor: statusColors[app.status] + '20',
                            color: statusColors[app.status]
                          }}
                        >
                          <StatusIcon className="w-4 h-4" />
                          {getStatusLabel(app.status)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        {app.salary}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Interviews */}
          {interviews.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Phone className="w-5 h-5 text-purple-600" />
                Scheduled Interviews ({interviews.length})
              </h3>
              <div className="space-y-3">
                {interviews.map(app => (
                  <div
                    key={app.id}
                    className="border-l-4 border-purple-500 p-4 bg-purple-50 rounded-r-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-lg text-purple-900">{app.company}</h4>
                        <p className="text-purple-700">{app.role}</p>
                      </div>
                      <div className="px-3 py-1 rounded-full text-sm font-semibold bg-purple-200 text-purple-800">
                        {getStatusLabel(app.status)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-purple-700">
                      <Calendar className="w-4 h-4" />
                      Interview scheduled
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Offer Deadlines */}
          {offers.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Gift className="w-5 h-5 text-green-600" />
                Offer Deadlines ({offers.length})
              </h3>
              <div className="space-y-3">
                {offers.map(app => (
                  <div
                    key={app.id}
                    className="border-l-4 border-green-500 p-4 bg-green-50 rounded-r-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-lg text-green-900">{app.company}</h4>
                        <p className="text-green-700">{app.role}</p>
                      </div>
                      <div className="px-3 py-1 rounded-full text-sm font-semibold bg-green-200 text-green-800">
                        Offer Deadline
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-green-700 font-semibold">
                      <AlertCircle className="w-4 h-4" />
                      Decision due today
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DateDetails;
