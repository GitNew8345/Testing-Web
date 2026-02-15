
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PRD {
  overview: string;
  targetUsers: string[];
  problemStatement: string;
  goals: string[];
  keyFeatures: string[];
  userStories: string[];
  scopeIn: string[];
  scopeOut: string[];
}
