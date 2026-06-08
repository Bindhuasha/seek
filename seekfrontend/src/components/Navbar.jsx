import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <div className="navbar-wrapper">
      <nav className="navbar">
        <Link to="/" className="nav-brand">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          The Learning League
        </Link>
        <div className="nav-links">
          {isLandingPage ? (
            <>
              <Link to="/login" className="nav-item">Login</Link>
              <Link to="/signup" className="nav-item">Sign up</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}>Home</Link>
              <Link to="/tasks" className={`nav-item ${location.pathname === '/tasks' ? 'active' : ''}`}>Tasks</Link>
              <Link to="/quiz" className={`nav-item ${location.pathname === '/quiz' ? 'active' : ''}`}>Quiz</Link>
              <Link to="/account" className={`nav-item ${location.pathname === '/account' ? 'active' : ''}`}>Account</Link>
            </>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
