
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './components/DashboardLayout';
import Overview from './pages/Dashboard/Overview';
import UserInput from './pages/Dashboard/UserInput';
import CourseSuggestions from './pages/Dashboard/CourseSuggestions';
import LearningRoadmap from './pages/Dashboard/LearningRoadmap';
import UserReview from './pages/Dashboard/UserReview';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <ConditionalNavbar user={user} onLogout={handleLogout} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Features />} />
            <Route path="/contact" element={<Contact />} />
            <Route 
              path="/login" 
              element={user ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} 
            />
            <Route 
              path="/register" 
              element={user ? <Navigate to="/dashboard" /> : <Register />} 
            />
            
            {/* Protected Dashboard Routes */}
            <Route 
              path="/dashboard/*" 
              element={user ? <DashboardLayout user={user} onLogout={handleLogout} /> : <Navigate to="/login" />}
            >
              <Route index element={<Overview user={user} />} />
              <Route path="user-input" element={<UserInput />} />
              <Route path="courses" element={<CourseSuggestions />} />
              <Route path="roadmap" element={<LearningRoadmap />} />
              <Route path="review" element={<UserReview user={user} />} />
            </Route>
          </Routes>
        </main>
        <ConditionalFooter />
      </div>
    </Router>
  );
};

// Helper component to hide/show navbar based on path
const ConditionalNavbar: React.FC<{ user: User | null; onLogout: () => void }> = ({ user, onLogout }) => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');
  if (isDashboard) return null;
  return <Navbar user={user} onLogout={onLogout} />;
};

// Helper component to hide/show footer based on path
const ConditionalFooter: React.FC = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');
  return <Footer isDashboard={isDashboard} />;
};

export default App;
