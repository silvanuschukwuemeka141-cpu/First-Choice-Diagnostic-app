
export enum AppView {
  HOME = 'home',
  ABOUT = 'about',
  SERVICES = 'services',
  BOOKING = 'booking',
  REPORTS = 'reports',
  PARTNERS = 'partners',
  CONTACT = 'contact',
  AI_CHAT = 'ai_chat',
}

export interface Service {
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
  category: string;
  subCategory?: string;
}

export interface Report {
  id: string;
  date: string;
  type: string;
  status: 'Pending' | 'Ready';
  physician: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
