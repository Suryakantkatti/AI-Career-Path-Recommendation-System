
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'User' | 'Admin';
}

export interface UserFormData {
  name: string;
  gender: string;
  ugCourse: string;
  ugMajor: string;
  interests: string;
  skills: string[];
  cgpa: string;
  certification: boolean;
  certTitle: string;
  working: boolean;
  jobTitle: string;
  masters: boolean;
  mastersField: string;
}

export interface CareerMatch {
  name: string;
  match: number;
  reason: string;
}

export interface SkillAnalysis {
  name: string;
  current: number;
  required: number;
  improvement: number;
  status: 'Strong' | 'Moderate' | 'Missing';
}

export interface RecommendationResults {
  topCareer: CareerMatch;
  skillAnalysis: SkillAnalysis[];
  topCategory: string;
  timestamp: string;
}

export interface Review {
  id: string;
  userName: string;
  comment: string;
  date: string;
}

export interface Course {
  title: string;
  provider: string;
  level: string;
  duration: string;
  link: string;
}
