/**
 * Job Card Component
 * Displays job information with status tracking and save functionality
 */

import React, { useState, useEffect } from 'react';
import { getJobStatus, updateJobStatus, saveJob, removeSavedJob, isJobSaved } from '../utils/storage';
import { jobStatuses, statusColors } from '../data/jobs';

const JobCard = ({ job, onStatusChange, showSaveButton = true }) => {
  const [status, setStatus] = useState(() => getJobStatus(job.id));
  const [isSaved, setIsSaved] = useState(() => isJobSaved(job.id));

  // Sync status with localStorage on mount and when job changes
  useEffect(() => {
    setStatus(getJobStatus(job.id));
    setIsSaved(isJobSaved(job.id));
  }, [job.id]);

  const handleStatusChange = (newStatus) => {
    const result = updateJobStatus(job.id, newStatus, {
      title: job.title,
      company: job.company
    });
    
    if (result.changed) {
      setStatus(newStatus);
      if (onStatusChange) {
        onStatusChange(job.id, newStatus, result.previousStatus);
      }
    }
  };

  const handleSaveToggle = () => {
    if (isSaved) {
      removeSavedJob(job.id);
      setIsSaved(false);
    } else {
      saveJob(job);
      setIsSaved(true);
    }
  };

  const getStatusBadgeClass = (statusValue) => {
    const color = statusColors[statusValue] || 'neutral';
    return `status-badge status-badge--${color}`;
  };

  return (
    <div className="job-card">
      <div className="job-card__header">
        <div className="job-card__title-section">
          <h3 className="job-card__title">{job.title}</h3>
          <span className={getStatusBadgeClass(status)}>
            {status}
          </span>
        </div>
        <div className="job-card__company">{job.company}</div>
      </div>

      <div className="job-card__details">
        <div className="job-card__detail">
          <span className="job-card__detail-icon">📍</span>
          <span>{job.location}</span>
        </div>
        <div className="job-card__detail">
          <span className="job-card__detail-icon">💼</span>
          <span>{job.mode}</span>
        </div>
        <div className="job-card__detail">
          <span className="job-card__detail-icon">⭐</span>
          <span>{job.experience}</span>
        </div>
        <div className="job-card__detail">
          <span className="job-card__detail-icon">📊</span>
          <span>Match: {job.matchScore}%</span>
        </div>
      </div>

      <div className="job-card__meta">
        <span className="job-card__source">Source: {job.source}</span>
        <span className="job-card__salary">{job.salary}</span>
      </div>

      <div className="job-card__status-section">
        <span className="job-card__status-label">Status:</span>
        <div className="job-card__status-buttons">
          <button
            className={`status-btn ${status === jobStatuses.NOT_APPLIED ? 'status-btn--active status-btn--neutral' : ''}`}
            onClick={() => handleStatusChange(jobStatuses.NOT_APPLIED)}
          >
            Not Applied
          </button>
          <button
            className={`status-btn ${status === jobStatuses.APPLIED ? 'status-btn--active status-btn--blue' : ''}`}
            onClick={() => handleStatusChange(jobStatuses.APPLIED)}
          >
            Applied
          </button>
          <button
            className={`status-btn ${status === jobStatuses.REJECTED ? 'status-btn--active status-btn--red' : ''}`}
            onClick={() => handleStatusChange(jobStatuses.REJECTED)}
          >
            Rejected
          </button>
          <button
            className={`status-btn ${status === jobStatuses.SELECTED ? 'status-btn--active status-btn--green' : ''}`}
            onClick={() => handleStatusChange(jobStatuses.SELECTED)}
          >
            Selected
          </button>
        </div>
      </div>

      <div className="job-card__actions">
        {showSaveButton && (
          <button
            className={`btn btn--small ${isSaved ? 'btn--secondary' : 'btn--primary'}`}
            onClick={handleSaveToggle}
          >
            {isSaved ? 'Saved' : 'Save Job'}
          </button>
        )}
        <button className="btn btn--tertiary btn--small">
          View Details
        </button>
      </div>
    </div>
  );
};

export default JobCard;
