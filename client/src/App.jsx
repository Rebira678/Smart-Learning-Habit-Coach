import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserProfile from './pages/UserProfile';
import HabitDashboard from './pages/HabitDashboard';
import HabitStats from './pages/HabitStats';
import HabitCoach from './pages/HabitCoach';
import Leaderboard from './pages/Leaderboard';
import HabitCalendar from './pages/HabitCalendar';
import HabitList from './pages/HabitList';
import LearningDashboard from './pages/LearningDashboard';
import LearningInput from './pages/LearningInput';
import LearningPathView from './pages/LearningPathView';
import TopicDetail from './pages/TopicDetail';
import ResourceRepository from './pages/ResourceRepository';
import Quiz from './pages/Quiz';

// Placeholder Pages for routing structure
const Placeholder = ({ title }) => (
  <div className="min-h-screen pt-24 px-8 bg-premium-dark text-white">
    <h1 className="text-3xl font-bold mb-4">{title}</h1>
    <p className="text-gray-400">Page under construction...</p>
  </div>
);

function AppContent() {
  const location = useLocation();
  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  return (
    <>
      {!isAuthPage && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<UserProfile />} />

          {/* Habit Tracker Routes */}
          <Route path="/habit-dashboard" element={<HabitDashboard />} />
          <Route path="/habits" element={<HabitList />} />
          <Route path="/habit-stats" element={<HabitStats />} />
          <Route path="/habit-calendar" element={<HabitCalendar />} />
          <Route path="/habit-coach" element={<HabitCoach />} />
          <Route path="/leaderboard" element={<Leaderboard />} />

          {/* Learning Path Routes */}
          <Route path="/learning-dashboard" element={<LearningDashboard />} />
          <Route path="/learning-input" element={<LearningInput />} />
          <Route path="/learning-path/:id" element={<LearningPathView />} />
          <Route path="/topic/:id" element={<TopicDetail />} />
          <Route path="/resources" element={<ResourceRepository />} />
          <Route path="/quiz" element={<Quiz />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
