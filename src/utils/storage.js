/**
 * Job Notification Tracker - localStorage Utilities
 * Handles persistence of job statuses and saved jobs
 */

const STORAGE_KEYS = {
  JOB_STATUS: "jobTrackerStatus",
  SAVED_JOBS: "jobTrackerSavedJobs",
  STATUS_HISTORY: "jobTrackerStatusHistory"
};

/**
 * Safely get item from localStorage with fallback
 */
const getStorageItem = (key, defaultValue = {}) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.warn(`Error reading from localStorage [${key}]:`, error);
    return defaultValue;
  }
};

/**
 * Safely set item to localStorage
 */
const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`Error writing to localStorage [${key}]:`, error);
    return false;
  }
};

/**
 * Get job status for a specific job
 * Returns "Not Applied" if no status exists
 */
export const getJobStatus = (jobId) => {
  const statuses = getStorageItem(STORAGE_KEYS.JOB_STATUS, {});
  return statuses[jobId] || "Not Applied";
};

/**
 * Get all job statuses
 */
export const getAllJobStatuses = () => {
  return getStorageItem(STORAGE_KEYS.JOB_STATUS, {});
};

/**
 * Update job status and record in history
 */
export const updateJobStatus = (jobId, status, jobDetails = {}) => {
  // Update current status
  const statuses = getStorageItem(STORAGE_KEYS.JOB_STATUS, {});
  const previousStatus = statuses[jobId] || "Not Applied";
  
  // Only update if status changed
  if (previousStatus === status) {
    return { success: false, changed: false, previousStatus };
  }
  
  statuses[jobId] = status;
  setStorageItem(STORAGE_KEYS.JOB_STATUS, statuses);
  
  // Record in history
  const history = getStorageItem(STORAGE_KEYS.STATUS_HISTORY, []);
  const historyEntry = {
    id: `history-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    jobId,
    jobTitle: jobDetails.title || "Unknown Job",
    company: jobDetails.company || "Unknown Company",
    status,
    previousStatus,
    timestamp: new Date().toISOString()
  };
  
  // Add to beginning, keep only last 50 entries
  history.unshift(historyEntry);
  if (history.length > 50) {
    history.pop();
  }
  setStorageItem(STORAGE_KEYS.STATUS_HISTORY, history);
  
  return { success: true, changed: true, previousStatus, entry: historyEntry };
};

/**
 * Get status change history
 */
export const getStatusHistory = (limit = 20) => {
  const history = getStorageItem(STORAGE_KEYS.STATUS_HISTORY, []);
  return history.slice(0, limit);
};

/**
 * Clear all job tracking data
 */
export const clearAllJobData = () => {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};

/**
 * Save a job to saved jobs
 */
export const saveJob = (job) => {
  const savedJobs = getStorageItem(STORAGE_KEYS.SAVED_JOBS, []);
  
  // Check if already saved
  if (savedJobs.some(savedJob => savedJob.id === job.id)) {
    return { success: false, alreadySaved: true };
  }
  
  savedJobs.push({
    ...job,
    savedAt: new Date().toISOString()
  });
  
  setStorageItem(STORAGE_KEYS.SAVED_JOBS, savedJobs);
  return { success: true, alreadySaved: false };
};

/**
 * Remove a job from saved jobs
 */
export const removeSavedJob = (jobId) => {
  const savedJobs = getStorageItem(STORAGE_KEYS.SAVED_JOBS, []);
  const filtered = savedJobs.filter(job => job.id !== jobId);
  setStorageItem(STORAGE_KEYS.SAVED_JOBS, filtered);
  return { success: true };
};

/**
 * Get all saved jobs
 */
export const getSavedJobs = () => {
  return getStorageItem(STORAGE_KEYS.SAVED_JOBS, []);
};

/**
 * Check if a job is saved
 */
export const isJobSaved = (jobId) => {
  const savedJobs = getStorageItem(STORAGE_KEYS.SAVED_JOBS, []);
  return savedJobs.some(job => job.id === jobId);
};

/**
 * Get saved job count
 */
export const getSavedJobCount = () => {
  const savedJobs = getStorageItem(STORAGE_KEYS.SAVED_JOBS, []);
  return savedJobs.length;
};
