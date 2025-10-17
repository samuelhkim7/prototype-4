import { useState, useMemo } from 'react';
import CalendarView from './components/CalendarView';
import Sidebar from './components/Sidebar';
import DateDetails from './components/DateDetails';
import { mockApplications } from './data/mockData';
import { Briefcase } from 'lucide-react';
import './App.css';

function App() {
  const [viewMode, setViewMode] = useState('month');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDate, setSelectedDate] = useState(null);

  const filteredApplications = useMemo(() => {
    if (statusFilter === 'all') return mockApplications;
    return mockApplications.filter(app => app.status === statusFilter);
  }, [statusFilter]);

  const handleDateClick = (date) => {
    setSelectedDate(date);
  };

  const handleCloseDetails = () => {
    setSelectedDate(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Job Application Dashboard</h1>
              <p className="text-gray-600">Track your job search progress</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar
              applications={mockApplications}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />
          </div>

          {/* Calendar */}
          <div className="lg:col-span-2">
            <CalendarView
              applications={filteredApplications}
              viewMode={viewMode}
              onDateClick={handleDateClick}
              selectedDate={selectedDate}
            />
          </div>
        </div>
      </main>

      {/* Date Details Modal */}
      {selectedDate && (
        <DateDetails
          date={selectedDate}
          applications={mockApplications}
          onClose={handleCloseDetails}
        />
      )}
    </div>
  );
}

export default App
