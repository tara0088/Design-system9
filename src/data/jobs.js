/**
 * Job Notification Tracker - Sample Job Data
 */

export const sampleJobs = [
  {
    id: "job-001",
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    mode: "Remote",
    experience: "5+ years",
    source: "LinkedIn",
    matchScore: 95,
    postedDate: "2026-02-20",
    description: "We're looking for an experienced Frontend Developer to join our team...",
    salary: "$140k - $180k"
  },
  {
    id: "job-002",
    title: "Full Stack Engineer",
    company: "StartupXYZ",
    location: "New York, NY",
    mode: "Hybrid",
    experience: "3-5 years",
    source: "Indeed",
    matchScore: 88,
    postedDate: "2026-02-22",
    description: "Join our fast-growing startup as a Full Stack Engineer...",
    salary: "$120k - $150k"
  },
  {
    id: "job-003",
    title: "React Developer",
    company: "Digital Solutions",
    location: "Austin, TX",
    mode: "On-site",
    experience: "2-4 years",
    source: "Glassdoor",
    matchScore: 82,
    postedDate: "2026-02-23",
    description: "Looking for a React Developer to build modern web applications...",
    salary: "$100k - $130k"
  },
  {
    id: "job-004",
    title: "UI/UX Engineer",
    company: "DesignHub",
    location: "Seattle, WA",
    mode: "Remote",
    experience: "3+ years",
    source: "LinkedIn",
    matchScore: 91,
    postedDate: "2026-02-21",
    description: "Combine your design and engineering skills in this unique role...",
    salary: "$130k - $160k"
  },
  {
    id: "job-005",
    title: "JavaScript Developer",
    company: "WebWorks",
    location: "Chicago, IL",
    mode: "Hybrid",
    experience: "1-3 years",
    source: "Indeed",
    matchScore: 75,
    postedDate: "2026-02-24",
    description: "Entry to mid-level JavaScript Developer position...",
    salary: "$80k - $110k"
  },
  {
    id: "job-006",
    title: "Senior Software Engineer",
    company: "Enterprise Systems",
    location: "Boston, MA",
    mode: "On-site",
    experience: "7+ years",
    source: "Company Website",
    matchScore: 85,
    postedDate: "2026-02-19",
    description: "Lead development efforts for our enterprise platform...",
    salary: "$160k - $200k"
  },
  {
    id: "job-007",
    title: "Frontend Architect",
    company: "ScaleUp Inc",
    location: "Denver, CO",
    mode: "Remote",
    experience: "6+ years",
    source: "LinkedIn",
    matchScore: 93,
    postedDate: "2026-02-23",
    description: "Design and implement frontend architecture for scaling products...",
    salary: "$150k - $190k"
  },
  {
    id: "job-008",
    title: "Web Developer",
    company: "Creative Agency",
    location: "Los Angeles, CA",
    mode: "Hybrid",
    experience: "2-4 years",
    source: "Glassdoor",
    matchScore: 78,
    postedDate: "2026-02-22",
    description: "Join our creative team building websites for top brands...",
    salary: "$90k - $120k"
  },
  {
    id: "job-009",
    title: "TypeScript Developer",
    company: "FinTech Pro",
    location: "Miami, FL",
    mode: "Remote",
    experience: "4+ years",
    source: "Indeed",
    matchScore: 89,
    postedDate: "2026-02-24",
    description: "Build type-safe applications for the financial industry...",
    salary: "$135k - $170k"
  },
  {
    id: "job-010",
    title: "Junior Frontend Developer",
    company: "LearnTech",
    location: "Portland, OR",
    mode: "On-site",
    experience: "0-2 years",
    source: "LinkedIn",
    matchScore: 70,
    postedDate: "2026-02-25",
    description: "Great opportunity for recent graduates to start their career...",
    salary: "$65k - $85k"
  },
  {
    id: "job-011",
    title: "React Native Developer",
    company: "MobileFirst",
    location: "Atlanta, GA",
    mode: "Hybrid",
    experience: "3+ years",
    source: "Company Website",
    matchScore: 86,
    postedDate: "2026-02-21",
    description: "Build cross-platform mobile applications with React Native...",
    salary: "$115k - $145k"
  },
  {
    id: "job-012",
    title: "Senior UI Engineer",
    company: "E-Commerce Giant",
    location: "San Jose, CA",
    mode: "Remote",
    experience: "5+ years",
    source: "LinkedIn",
    matchScore: 94,
    postedDate: "2026-02-20",
    description: "Shape the user experience for millions of customers...",
    salary: "$155k - $195k"
  }
];

export const jobStatuses = {
  NOT_APPLIED: "Not Applied",
  APPLIED: "Applied",
  REJECTED: "Rejected",
  SELECTED: "Selected"
};

export const statusColors = {
  [jobStatuses.NOT_APPLIED]: "neutral",
  [jobStatuses.APPLIED]: "blue",
  [jobStatuses.REJECTED]: "red",
  [jobStatuses.SELECTED]: "green"
};
