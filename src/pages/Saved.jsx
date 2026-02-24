/**
 * Saved Jobs Page
 * Displays saved jobs with status tracking
 */

import React, { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';
import { getSavedJobs } from '../utils/storage';

const Saved = ({ onStatusChange }) => {
  const [savedJobs, setSavedJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load saved jobs from localStorage
    const jobs = getSavedJobs();
    setSavedJobs(jobs);
    setIsLoading(false);
  }, []);

  const handleStatusChange = (jobId, newStatus, previousStatus) => {
    if (onStatusChange) {
      onStatusChange(jobId, newStatus, previousStatus);
    }
  };

  const handleUnsave = (jobId) => {
    setSavedJobs(prev => prev.filter(job => job.id !== jobId));
  };

  if (isLoading) {
    return (
      <div className="saved">
        <div className="saved__header">
          <h1 className="saved__title">Saved Jobs</h1>
        </div>
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="saved">
      <div className="saved__header">
        <h1 className="saved__title">Saved Jobs</h1>
        <p className="saved__subtitle">
          {savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved
        </p>
      </div>

      <div className="jobs-grid">
        {savedJobs.length > 0 ? (
          savedJobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              onStatusChange={handleStatusChange}
              showSaveButton={false}
            />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-state__icon">💼</div>
            <h3 className="empty-state__title">No saved jobs yet</h3>
            <p className="empty-state__description">
              Browse the dashboard and save jobs you're interested in. They'll appear here with their status tracking.
            </p>
            <a href="/dashboard" className="btn btn--primary">
              Browse Jobs
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Saved;
