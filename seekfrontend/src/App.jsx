import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import CoursesPage from './pages/CoursesPage';
import QuizPage from './pages/QuizPage';
import AccountPage from './pages/AccountPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import TasksPage from './pages/TasksPage';
import TopicPage from './pages/TopicPage';
import SeekAIPage from './pages/SeekAIPage';
import LeaderboardPage from './pages/LeaderboardPage';
import BottomNav from './components/BottomNav';
import FocusMonitor from './components/FocusMonitor';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('seekToken');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const ScrollToTop = () => {
  const location = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
};

const AppContent = () => {
  const location = useLocation();
  const hideBottomNavRoutes = ['/', '/login', '/signup'];
  const showBottomNav = !hideBottomNavRoutes.includes(location.pathname);

  return (
    <div className="app-container" style={{ paddingBottom: showBottomNav ? '64px' : '0' }}>
      <ScrollToTop />
      <FocusMonitor />
      <main className="main-content" style={{ padding: 0 }}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/courses" element={<ProtectedRoute><CoursesPage /></ProtectedRoute>} />
          <Route path="/topic/:branchId/:subjectId/:unitId/:topicId" element={<ProtectedRoute><TopicPage /></ProtectedRoute>} />
          <Route path="/tasks" element={<ProtectedRoute><TasksPage /></ProtectedRoute>} />
          <Route path="/seek" element={<ProtectedRoute><SeekAIPage /></ProtectedRoute>} />
          <Route path="/quiz/:branchId/:subjectId/:unitId/:quizId" element={<ProtectedRoute><QuizPage /></ProtectedRoute>} />
          <Route path="/account" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
          <Route path="/leaderboard" element={<ProtectedRoute><LeaderboardPage /></ProtectedRoute>} />
        </Routes>
      </main>
      {showBottomNav && <BottomNav />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
