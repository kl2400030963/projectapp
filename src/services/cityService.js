import {
  SERVICES_DATA, INFRA_DATA, AMENITIES_DATA,
  ISSUES_DATA, FEEDBACK_DATA,
} from '../utils/constants';

// In-memory store — replace with API calls in production
let services       = [...SERVICES_DATA];
let infrastructure = [...INFRA_DATA];
let amenities      = [...AMENITIES_DATA];
let issues         = [...ISSUES_DATA];
let feedback       = [...FEEDBACK_DATA];

export const getServices       = () => [...services];
export const getInfrastructure = () => [...infrastructure];
export const getAmenities      = () => [...amenities];
export const getIssues         = () => [...issues];
export const getFeedback       = () => [...feedback];

export const saveService = (item) => {
  services = item.id
    ? services.map((s) => (s.id === item.id ? item : s))
    : [...services, { ...item, id: Date.now() }];
  return [...services];
};

export const saveInfrastructure = (item) => {
  infrastructure = item.id
    ? infrastructure.map((i) => (i.id === item.id ? item : i))
    : [...infrastructure, { ...item, id: Date.now() }];
  return [...infrastructure];
};

export const addIssue = (item) => {
  issues = [...issues, { ...item, id: Date.now() }];
  return [...issues];
};

export const updateIssueStatus = (id, status) => {
  issues = issues.map((i) => (i.id === id ? { ...i, status } : i));
  return [...issues];
};

export const addFeedback = (item) => {
  feedback = [...feedback, { ...item, id: Date.now() }];
  return [...feedback];
};
