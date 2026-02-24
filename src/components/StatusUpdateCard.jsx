/**
 * Status Update Card Component
 * Displays a single status update entry for the digest page
 */

import React from 'react';
import { statusColors } from '../data/jobs';

const StatusUpdateCard = ({ update }) => {
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusClass = (status) => {
    const color = statusColors[status] || 'neutral';
    return `status-badge status-badge--${color}`;
  };

  return (
    <div className="status-update-card">
      <div className="status-update-card__header">
        <h4 className="status-update-card__title">{update.jobTitle}</h4>
        <span className={getStatusClass(update.status)}>
          {update.status}
        </span>
      </div>
      <div className="status-update-card__company">{update.company}</div>
      <div className="status-update-card__meta">
        <span className="status-update-card__date">{formatDate(update.timestamp)}</span>
        {update.previousStatus && update.previousStatus !== 'Not Applied' && (
          <span className="status-update-card__previous">
            Changed from: {update.previousStatus}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatusUpdateCard;
