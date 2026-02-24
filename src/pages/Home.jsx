/**
 * Home Page
 * Landing page with overview and navigation
 */

import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <div className="home__hero">
        <h1 className="home__title">Job Notification Tracker</h1>
        <p className="home__subtitle">
          Track your job applications with ease. Save jobs, update statuses, and monitor your progress—all in one place.
        </p>
        <div className="home__actions">
          <Link to="/dashboard" className="btn btn--primary btn--large">
            View Jobs
          </Link>
          <Link to="/saved" className="btn btn--secondary btn--large">
            Saved Jobs
          </Link>
        </div>
      </div>

      <div className="home__features">
        <div className="feature-card">
          <div className="feature-card__icon">📋</div>
          <h3 className="feature-card__title">Track Status</h3>
          <p className="feature-card__description">
            Keep track of your application status: Not Applied, Applied, Rejected, or Selected.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-card__icon">💾</div>
          <h3 className="feature-card__title">Save Jobs</h3>
          <p className="feature-card__description">
            Save interesting jobs to review later. All your saved jobs persist across sessions.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-card__icon">📊</div>
          <h3 className="feature-card__title">Activity Digest</h3>
          <p className="feature-card__description">
            View your recent status updates and track your overall application progress.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-card__icon">🔍</div>
          <h3 className="feature-card__title">Smart Filters</h3>
          <p className="feature-card__description">
            Filter jobs by keyword, location, mode, experience, source, match score, and status.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
