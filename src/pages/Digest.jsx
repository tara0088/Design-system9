/**
 * Digest Page
 * Shows recent status updates and activity summary
 */

import React, { useState, useEffect } from 'react';
import StatusUpdateCard from '../components/StatusUpdateCard';
import { getStatusHistory, getSavedJobs, getAllJobStatuses } from '../utils/storage';
import { jobStatuses } from '../data/jobs';

const Digest = () => {
  const [statusUpdates, setStatusUpdates] = useState([]);
  const [stats, setStats] = useState({
    totalSaved: 0,
    notApplied: 0,
    applied: 0,
    rejected: 0,
    selected: 0
  });

  useEffect(() => {
    // Load status history
    const history = getStatusHistory(20);
    setStatusUpdates(history);

    // Calculate stats
    const savedJobs = getSavedJobs();
    const allStatuses = getAllJobStatuses();
    
    const statusCounts = Object.values(allStatuses).reduce((acc, status) => {
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    // Count jobs without status as "Not Applied"
    const jobsWithStatus = Object.keys(allStatuses).length;
    const totalJobs = 12; // Total sample jobs
    const notAppliedCount = (statusCounts[jobStatuses.NOT_APPLIED] || 0) + 
                           (totalJobs - jobsWithStatus);

    setStats({
      totalSaved: savedJobs.length,
      notApplied: notAppliedCount,
      applied: statusCounts[jobStatuses.APPLIED] || 0,
      rejected: statusCounts[jobStatuses.REJECTED] || 0,
      selected: statusCounts[jobStatuses.SELECTED] || 0
    });
  }, []);

  return (
    <div className="digest">
      <div className="digest__header">
        <h1 className="digest__title">Activity Digest</h1>
        <p className="digest__subtitle">
          Track your job application progress and recent updates
        </p>
      </div>

      {/* Stats Overview */}
      <div className="stats-grid">
        <div className="stat-card stat-card--saved">
          <div className="stat-card__value">{stats.totalSaved}</div>
          <div className="stat-card__label">Saved Jobs</div>
        </div>
        <div className="stat-card stat-card--neutral">
          <div className="stat-card__value">{stats.notApplied}</div>
          <div className="stat-card__label">Not Applied</div>
        </div>
        <div className="stat-card stat-card--blue">
          <div className="stat-card__value">{stats.applied}</div>
          <div className="stat-card__label">Applied</div>
        </div>
        <div className="stat-card stat-card--red">
          <div className="stat-card__value">{stats.rejected}</div>
          <div className="stat-card__label">Rejected</div>
        </div>
        <div className="stat-card stat-card--green">
          <div className="stat-card__value">{stats.selected}</div>
          <div className="stat-card__label">Selected</div>
        </div>
      </div>

      {/* Recent Status Updates Section */}
      <div className="digest__section">
        <h2 className="digest__section-title">Recent Status Updates</h2>
        
        {statusUpdates.length > 0 ? (
          <div className="status-updates-list">
            {statusUpdates.map(update => (
              <StatusUpdateCard key={update.id} update={update} />
            ))}
          </div>
        ) : (
          <div className="empty-state empty-state--small">
            <div className="empty-state__icon">📝</div>
            <h3 className="empty-state__title">No updates yet</h3>
            <p className="empty-state__description">
              Start tracking job statuses on the dashboard. Your recent changes will appear here.
            </p>
          </div>
        )}
      </div>

      {/* Quick Tips */}
      <div className="digest__tips">
        <h3 className="digest__tips-title">Tips</h3>
        <ul className="digest__tips-list">
          <li>Update job statuses regularly to keep track of your applications</li>
          <li>Use the dashboard filters to find jobs matching your criteria</li>
          <li>Saved jobs persist across sessions for easy access</li>
        </ul>
      </div>
    </div>
  );
};

export default Digest;
