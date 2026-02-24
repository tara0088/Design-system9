/**
 * Dashboard Page
 * Main job listing with comprehensive filters including status filter
 */

import React, { useState, useMemo } from 'react';
import JobCard from '../components/JobCard';
import { sampleJobs, jobStatuses } from '../data/jobs';
import { getAllJobStatuses } from '../utils/storage';

const Dashboard = ({ onStatusChange }) => {
  // Filter states
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [mode, setMode] = useState('All');
  const [experience, setExperience] = useState('All');
  const [source, setSource] = useState('All');
  const [matchThreshold, setMatchThreshold] = useState(0);
  const [statusFilter, setStatusFilter] = useState('All');

  // Get unique values for filter options
  const locations = [...new Set(sampleJobs.map(job => job.location.split(',')[0]))];
  const modes = ['All', ...new Set(sampleJobs.map(job => job.mode))];
  const experiences = ['All', ...new Set(sampleJobs.map(job => job.experience))];
  const sources = ['All', ...new Set(sampleJobs.map(job => job.source))];
  const statuses = ['All', ...Object.values(jobStatuses)];

  // Apply all filters with AND logic
  const filteredJobs = useMemo(() => {
    const jobStatusesMap = getAllJobStatuses();
    
    return sampleJobs.filter(job => {
      // Keyword filter
      const keywordMatch = !keyword || 
        job.title.toLowerCase().includes(keyword.toLowerCase()) ||
        job.company.toLowerCase().includes(keyword.toLowerCase()) ||
        job.description.toLowerCase().includes(keyword.toLowerCase());

      // Location filter
      const locationMatch = location === '' || 
        job.location.toLowerCase().includes(location.toLowerCase());

      // Mode filter
      const modeMatch = mode === 'All' || job.mode === mode;

      // Experience filter
      const experienceMatch = experience === 'All' || job.experience === experience;

      // Source filter
      const sourceMatch = source === 'All' || job.source === source;

      // Match threshold filter
      const thresholdMatch = job.matchScore >= matchThreshold;

      // Status filter - uses localStorage status or defaults to "Not Applied"
      const jobStatus = jobStatusesMap[job.id] || 'Not Applied';
      const statusMatch = statusFilter === 'All' || jobStatus === statusFilter;

      // All filters must pass (AND logic)
      return keywordMatch && 
             locationMatch && 
             modeMatch && 
             experienceMatch && 
             sourceMatch && 
             thresholdMatch &&
             statusMatch;
    });
  }, [keyword, location, mode, experience, source, matchThreshold, statusFilter]);

  const handleStatusChange = (jobId, newStatus, previousStatus) => {
    if (onStatusChange) {
      onStatusChange(jobId, newStatus, previousStatus);
    }
  };

  const clearFilters = () => {
    setKeyword('');
    setLocation('');
    setMode('All');
    setExperience('All');
    setSource('All');
    setMatchThreshold(0);
    setStatusFilter('All');
  };

  const hasActiveFilters = keyword || location || mode !== 'All' || 
    experience !== 'All' || source !== 'All' || matchThreshold > 0 || statusFilter !== 'All';

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <h1 className="dashboard__title">Job Dashboard</h1>
        <p className="dashboard__subtitle">
          Found {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="filters">
        <div className="filters__row">
          <div className="filter-group">
            <label className="filter-label">Keyword</label>
            <input
              type="text"
              className="filter-input"
              placeholder="Search jobs..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <label className="filter-label">Location</label>
            <input
              type="text"
              className="filter-input"
              placeholder="City or state..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <label className="filter-label">Mode</label>
            <select
              className="filter-select"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              {modes.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Experience</label>
            <select
              className="filter-select"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            >
              {experiences.map(e => <option key={e} value={e}>{e}</option>)}
            </select>
          </div>
        </div>

        <div className="filters__row">
          <div className="filter-group">
            <label className="filter-label">Source</label>
            <select
              className="filter-select"
              value={source}
              onChange={(e) => setSource(e.target.value)}
            >
              {sources.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Min Match: {matchThreshold}%</label>
            <input
              type="range"
              className="filter-range"
              min="0"
              max="100"
              value={matchThreshold}
              onChange={(e) => setMatchThreshold(Number(e.target.value))}
            />
          </div>
          <div className="filter-group">
            <label className="filter-label">Status</label>
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          {hasActiveFilters && (
            <div className="filter-group filter-group--action">
              <button className="btn btn--tertiary btn--small" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="jobs-grid">
        {filteredJobs.length > 0 ? (
          filteredJobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              onStatusChange={handleStatusChange}
            />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-state__icon">🔍</div>
            <h3 className="empty-state__title">No jobs found</h3>
            <p className="empty-state__description">
              Try adjusting your filters to see more results.
            </p>
            {hasActiveFilters && (
              <button className="btn btn--primary" onClick={clearFilters}>
                Clear All Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
