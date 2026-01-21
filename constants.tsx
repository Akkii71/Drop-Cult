
import React from 'react';
import { Product, MoodboardItem } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'ECHO HOODIE',
    tagline: 'Feels Like Silence',
    price: 185,
    image: 'https://picsum.photos/seed/echo/600/800',
    description: 'Heavyweight double-brushed cotton. A sanctuary in the noise.',
    category: 'Outerwear',
    limited: true,
    stockCount: 12,
    mood: ['dark', 'chill', 'night']
  },
  {
    id: '2',
    name: 'VELOCITY CARGOS',
    tagline: 'Flows Over Terrain',
    price: 240,
    image: 'https://picsum.photos/seed/velocity/600/800',
    description: 'Water-resistant tactical ripstop. Multi-pocket architecture.',
    category: 'Bottoms',
    limited: false,
    mood: ['rage', 'urban', 'active']
  },
  {
    id: '3',
    name: 'DBR LBL',
    tagline: 'The Signature',
    price: 95,
    image: 'https://picsum.photos/seed/dbr/600/800',
    description: 'Distressed hem luxury tee. Raw character.',
    category: 'Essentials',
    limited: true,
    stockCount: 5,
    mood: ['minimal', 'night']
  },
  {
    id: '4',
    name: 'GHOST SHELL',
    tagline: 'Invisible Presence',
    price: 420,
    image: 'https://picsum.photos/seed/ghost/600/800',
    description: 'Semi-translucent technical fabric. Wind-breaker DNA.',
    category: 'Outerwear',
    limited: true,
    stockCount: 8,
    mood: ['cyber', 'urban']
  }
];

export const MOCK_MOODBOARD: MoodboardItem[] = [
  {
    id: 'm1',
    type: 'image',
    url: 'https://picsum.photos/seed/mood1/800/1200',
    user: { username: 'cult_member_01', avatar: 'https://i.pravatar.cc/150?u=1' },
    likes: 1240,
    comments: [],
    taggedProducts: ['1']
  },
  {
    id: 'm2',
    type: 'image',
    url: 'https://picsum.photos/seed/mood2/800/1200',
    user: { username: 'neon_soul', avatar: 'https://i.pravatar.cc/150?u=2' },
    likes: 890,
    comments: [],
    taggedProducts: ['2', '3']
  }
];
