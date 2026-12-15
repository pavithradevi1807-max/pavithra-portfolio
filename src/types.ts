export interface Project {
  id: string;
  title: string;
  description: string;
  fullDetails: string;
  image: string;
  tags: string[];
  cnnModel?: boolean; // True if this project showcases CNN architecture
  prototypeUrl?: string;
  githubUrl?: string;
}

export interface SkillGroup {
  id: string;
  name: string;
  iconName: string;
  skills: string[];
}

export interface Message {
  role: "user" | "model";
  content: string;
  timestamp: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface RecruiterMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}
