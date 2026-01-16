
export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  link?: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
}

export interface VisionBoardItem {
  id: string;
  prompt: string;
  imageUrl: string;
  timestamp: number;
}
