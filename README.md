# Job Application Timeline Dashboard

A modern, data visualization-focused dashboard for tracking job applications with an intuitive calendar interface.

![Job Application Dashboard](https://img.shields.io/badge/React-18.3-blue) ![Vite](https://img.shields.io/badge/Vite-7.1-purple) ![Status](https://img.shields.io/badge/Status-Complete-green)

## 🎯 Features

### 📅 Calendar/Timeline Views
- **This Week View**: Focused 7-day view showing current week's activities
- **This Month View**: Complete monthly calendar with all applications plotted
- Interactive date selection with detailed modal views
- Color-coded status indicators for each application

### 🎨 Visual Status Tracking
- **Applied** (Gray): Initial applications submitted
- **Phone Screen** (Blue): First round interviews scheduled
- **Technical** (Purple): Technical interview stage
- **Onsite** (Orange): Final round onsite interviews
- **Offer** (Green): Offers received
- **Rejected** (Red): Applications declined

### 📊 Dashboard Features
- **Quick Stats Sidebar**:
  - Total applications count
  - Response rate percentage
  - Active interviews counter
  - Current offers

- **Smart Filtering**:
  - Filter by application status
  - View all or specific status types
  - Real-time count updates

- **Upcoming Events**:
  - 🎤 Interview dates highlighted and listed
  - ⏰ Offer deadlines prominently displayed
  - Date-specific event details

### 🖱️ Interactive Elements
- Click any date to see all applications submitted that day
- Click interview/deadline indicators to see details
- Modal popup with comprehensive application information
- Smooth transitions and hover effects

## 📦 Mock Data

 The dashboard comes pre-populated with:
- **18 job applications** spanning the past 2 months
- **3 upcoming interviews** scheduled
- **1 offer deadline** to track
- Realistic company names, roles, and salary ranges

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+ (recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd job-app-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## 🛠️ Tech Stack

- **React 18.3**: Modern React with hooks
- **Vite 7.1**: Lightning-fast build tool
- **date-fns**: Powerful date manipulation library
- **Lucide React**: Beautiful icon library
- **Custom CSS**: Tailwind-inspired utility classes

## 📁 Project Structure

```
src/
├── components/
│   ├── CalendarView.jsx      # Main calendar/timeline component
│   ├── Sidebar.jsx            # Filters and stats sidebar
│   └── DateDetails.jsx        # Date detail modal
├── data/
│   └── mockData.js            # Mock application data
├── App.jsx                     # Main application component
├── utilities.css              # Utility CSS classes
└── main.jsx                   # Application entry point
```

## 🎨 Customization

### Adding New Applications

Edit `src/data/mockData.js` to add more applications:

```javascript
{
  id: 19,
  company: 'Your Company',
  role: 'Your Role',
  applicationDate: new Date('2025-10-15'),
  status: 'applied', // or phone-screen, technical, onsite, offer, rejected
  salary: '$XXk - $YYk',
  interviewDate: new Date('2025-10-20'), // optional
  offerDeadline: new Date('2025-10-25'),  // optional
}
```

### Changing Colors

Modify status colors in `src/data/mockData.js`:

```javascript
export const statusColors = {
  applied: '#your-color',
  'phone-screen': '#your-color',
  // ... etc
};
```

## 📝 Git Tags

This project uses the tag `ASYST-5` to mark the initial implementation.

```bash
# View tags
git tag -l

# Checkout specific version
git checkout ASYST-5
```

## 🤝 Contributing

Feel free to fork this project and customize it for your own job search tracking needs!

## 📄 License

MIT License - feel free to use this for your personal job search!

## 🎉 Acknowledgments

Built with ❤️ to help job seekers stay organized and track their application progress effectively.
