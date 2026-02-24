/**
 * Navigation Component
 * Top navigation bar with route links
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getSavedJobCount } from '../utils/storage';

const Navigation = () => {
  const location = useLocation();
  const savedCount = getSavedJobCount();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navigation">
      <div className="navigation__brand">
        <Link to="/" className="navigation__logo">
          JobTracker
        </Link>
      </div>
      <div className="navigation__links">
        <Link
          to="/dashboard"
          className={`navigation__link ${isActive('/dashboard') ? 'navigation__link--active' : ''}`}
        >
          Dashboard
        </Link>
        <Link
          to="/saved"
          className={`navigation__link ${isActive('/saved') ? 'navigation__link--active' : ''}`}
        >
          Saved
          {savedCount > 0 && (
            <span className="navigation__badge">{savedCount}</span>
          )}
        </Link>
        <Link
          to="/digest"
          className={`navigation__link ${isActive('/digest') ? 'navigation__link--active' : ''}`}
        >
          Digest
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;
