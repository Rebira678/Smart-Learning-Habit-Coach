import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import HabitDashboard from './pages/HabitDashboard'; // Overview

// Habit Pages
import HabitList from './pages/habits/HabitList';
import HabitCalendar from './pages/habits/HabitCalendar';
import HabitAnalytics from './pages/habits/HabitAnalytics';
import HabitCoach from './pages/habits/HabitCoach';
import Settings from './pages/habits/Settings';

// Learning Pages
import LearningDashboard from './pages/learning/LearningDashboard';
import GoalInput from './pages/learning/GoalInput';
import TopicDetail from './pages/learning/TopicDetail';
import Quiz from './pages/learning/Quiz';
import RoadmapView from './pages/learning/RoadmapView';
import ResourceLibrary from './pages/learning/ResourceLibrary';

function AppContent() {
  const location = useLocation();

  return (
    <>
      {/* Navbar is handled inside MainLayout for dashboard pages, but we keep it here for Home/Auth if needed. 
          Actually, MainLayout routes handle their own nav. Let's make sure Home has nav. 
          For simplicity in this v2 architecture, Home has its own structure. 
          Dashboard pages use MainLayout. 
      */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Habit Tracker Routes */}
          <Route path="/habit-dashboard" element={<HabitDashboard />} />
          <Route path="/habits" element={<HabitList />} />
          <Route path="/calendar" element={<HabitCalendar />} />
          <Route path="/analytics" element={<HabitAnalytics />} />
          <Route path="/coach" element={<HabitCoach />} />
          <Route path="/settings" element={<Settings />} />

          {/* Learning Path Routes */}
          <Route path="/learning-dashboard" element={<LearningDashboard />} />
          <Route path="/learning/new" element={<GoalInput />} />
          <Route path="/learning/modules/:id" element={<TopicDetail />} />
          <Route path="/learning/quiz/:id" element={<Quiz />} />
          <Route path="/learning/roadmap" element={<RoadmapView />} />
          <Route path="/learning/resources" element={<ResourceLibrary />} />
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
