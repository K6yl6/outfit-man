
import { Category, Weather, Occasion } from './types';

export const COLORS = {
  GB_DARKEST: '#0f380f',
  GB_DARK: '#306230',
  GB_MID: '#8bac0f',
  GB_LIGHT: '#9bbc0f',
};

export const CATEGORIES: Category[] = ['Top', 'Bottom', 'Shoes', 'Outerwear', 'Accessory'];
export const WEATHERS: Weather[] = ['Hot', 'Warm', 'Cool', 'Cold', 'Rainy'];
export const OCCASIONS: Occasion[] = [
  'Casual lecture wear',
  'Semi-formal lecture / test wear',
  'Formal academic wear',
  'Practical / project work wear',
  'Off-campus casual wear',
  'Event / presentation wear'
];

export const INITIAL_ITEMS = [
  {
    id: '1',
    name: 'Lecture Hoodie',
    category: 'Top' as Category,
    color: 'Navy',
    weather: ['Warm', 'Cool'] as Weather[],
    occasion: 'Casual lecture wear' as Occasion,
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300',
    usageCount: 0
  },
  {
    id: '2',
    name: 'Smart Trousers',
    category: 'Bottom' as Category,
    color: 'Dark Grey',
    weather: ['Cool', 'Cold'] as Weather[],
    occasion: 'Semi-formal lecture / test wear' as Occasion,
    imageUrl: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300',
    usageCount: 0
  }
];
