export interface BusinessDivision {
  id: string;
  name: string;
  nepaliName: string;
  description: string;
  nepaliDescription: string;
  icon: string; // Lucide icon name
  bgGradient: string;
  badge: string;
  services: string[];
  nepaliServices: string[];
  highlights?: string[];
  nepaliHighlights?: string[];
}

export interface TimelineMilestone {
  year: string;
  title: string;
  nepaliTitle: string;
  description: string;
  nepaliDescription: string;
}

export interface ValueCard {
  title: string;
  nepaliTitle: string;
  description: string;
  nepaliDescription: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  nepaliRole: string;
  company: string;
  comment: string;
  nepaliComment: string;
  rating: number;
  avatar: string;
}

export interface TeamMember {
  name: string;
  role: string;
  nepaliRole: string;
  bio: string;
  nepaliBio: string;
  image: string;
  linkedin?: string;
  email?: string;
}

export interface FAQItem {
  question: string;
  nepaliQuestion: string;
  answer: string;
  nepaliAnswer: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
