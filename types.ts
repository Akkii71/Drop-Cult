
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  description: string;
  category: string;
  limited: boolean;
  stockCount?: number;
  mood: string[];
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  level: number;
  badges: string[];
  points: number;
}

export interface Comment {
  id: string;
  user: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export interface MoodboardItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  user: Partial<User>;
  likes: number;
  comments: Comment[];
  taggedProducts: string[];
}
