export enum SectorType {
  HUB = 'HUB',
  GAMES = 'GAMES',
  MUSIC = 'MUSIC',
  COMICS = 'COMICS',
  APPS = 'APPS',
  ADMIN = 'ADMIN'
}

export interface Track {
  title: string;
  duration: string;
  url?: string; // Audio URL
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  year: string;
  tags: string[];
  imageUrl: string;
  
  // Specific fields based on type
  link?: string; // For Games/Apps (iframe or download)
  tracks?: Track[]; // For Music
  pages?: string[]; // For Comics (array of image URLs)
  videoUrl?: string; // For Music Clips
  fullDescription?: string; // For Apps extended text
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}