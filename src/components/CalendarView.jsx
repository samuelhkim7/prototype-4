import { 
  format, 
  startOfWeek, 
  endOfWeek, 
  startOfMonth, 
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isToday,
  isSameMonth,
} from 'date-fns';
import { statusColors } from '../data/mockData';

const CalendarView = ({ applications, viewMode, onDateClick, selectedDate }) => {
  const today = new Date();
  
  const getDateRange = () => {
    if (viewMode === 'week') {
      return {
        start: startOfWeek(today, { weekStartsOn: 0 }),
        end: endOfWeek(today, { weekStartsOn: 0 }),
      };
    } else {
      return {
        start: startOfMonth(today),
        end: endOfMonth(today),
      };
    }
  };

  const { start, end } = getDateRange();
  const days = eachDayOfInterval({ start, end });

  const getApplicationsForDate = (date) => {
    return applications.filter(app => 
      isSameDay(new Date(app.applicationDate), date)
    );
  };

  const getEventsForDate = (date) => {
    const apps = getApplicationsForDate(date);
    const interviews = applications.filter(app => 
      app.interviewDate && isSameDay(new Date(app.interviewDate), date)
    );
    const offers = applications.filter(app => 
      app.offerDeadline && isSameDay(new Date(app.offerDeadline), date)
    );
    
    return { apps, interviews, offers };
  };

  const renderWeekView = () => {
    return (
      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="font-semibold text-center py-2 text-gray-700">
            {day}
          </div>
        ))}
        {days.map(day => {
          const { apps, interviews, offers } = getEventsForDate(day);
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const isTodayDate = isToday(day);
          
          return (
            <div
              key={day.toISOString()}
              onClick={() => onDateClick(day)}
              className={`min-h-32 p-2 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                isTodayDate ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
              } ${isSelected ? 'ring-2 ring-blue-400' : ''}`}
            >
              <div className={`text-sm font-semibold mb-1 ${isTodayDate ? 'text-blue-600' : 'text-gray-700'}`}>
                {format(day, 'd')}
              </div>
              
              {/* Application dots */}
              <div className="space-y-1">
                {apps.map(app => (
                  <div
                    key={app.id}
                    className="text-xs p-1 rounded truncate"
                    style={{ backgroundColor: statusColors[app.status] + '20', color: statusColors[app.status] }}
                    title={`${app.company} - ${app.role}`}
                  >
                    {app.company}
                  </div>
                ))}
                
                {/* Interview markers */}
                {interviews.map(app => (
                  <div
                    key={`int-${app.id}`}
                    className="text-xs p-1 rounded bg-purple-100 text-purple-700 font-semibold"
                    title={`Interview: ${app.company}`}
                  >
                    🎤 {app.company}
                  </div>
                ))}
                
                {/* Offer deadline markers */}
                {offers.map(app => (
                  <div
                    key={`offer-${app.id}`}
                    className="text-xs p-1 rounded bg-green-100 text-green-700 font-semibold"
                    title={`Offer Deadline: ${app.company}`}
                  >
                    ⏰ {app.company}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderMonthView = () => {
    const monthStart = startOfMonth(today);
    const monthEnd = endOfMonth(today);
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

    return (
      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="font-semibold text-center py-2 text-gray-700">
            {day}
          </div>
        ))}
        {calendarDays.map(day => {
          const { apps, interviews, offers } = getEventsForDate(day);
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const isTodayDate = isToday(day);
          const isCurrentMonth = isSameMonth(day, today);
          
          return (
            <div
              key={day.toISOString()}
              onClick={() => onDateClick(day)}
              className={`min-h-24 p-2 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                !isCurrentMonth ? 'bg-gray-50 opacity-50' : 'bg-white'
              } ${isTodayDate ? 'border-blue-500 bg-blue-50' : 'border-gray-200'} ${
                isSelected ? 'ring-2 ring-blue-400' : ''
              }`}
            >
              <div className={`text-sm font-semibold mb-1 ${isTodayDate ? 'text-blue-600' : 'text-gray-700'}`}>
                {format(day, 'd')}
              </div>
              
              {/* Event indicators */}
              <div className="space-y-1">
                {apps.slice(0, 2).map(app => (
                  <div
                    key={app.id}
                    className="text-xs p-1 rounded truncate"
                    style={{ backgroundColor: statusColors[app.status] + '20', color: statusColors[app.status] }}
                    title={`${app.company} - ${app.role}`}
                  >
                    {app.company}
                  </div>
                ))}
                {apps.length > 2 && (
                  <div className="text-xs text-gray-500">+{apps.length - 2} more</div>
                )}
                
                {interviews.length > 0 && (
                  <div className="text-xs p-1 rounded bg-purple-100 text-purple-700 font-semibold">
                    🎤 Interview
                  </div>
                )}
                
                {offers.length > 0 && (
                  <div className="text-xs p-1 rounded bg-green-100 text-green-700 font-semibold">
                    ⏰ Deadline
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {format(today, 'MMMM yyyy')}
        </h2>
      </div>
      {viewMode === 'week' ? renderWeekView() : renderMonthView()}
    </div>
  );
};

export default CalendarView;
