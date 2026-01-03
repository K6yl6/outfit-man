
export type Category = 'Top' | 'Bottom' | 'Shoes' | 'Outerwear' | 'Accessory';
export type Weather = 'Hot' | 'Warm' | 'Cool' | 'Cold' | 'Rainy';
export type Occasion = 
  | 'Casual lecture wear' 
  | 'Semi-formal lecture / test wear' 
  | 'Formal academic wear' 
  | 'Practical / project work wear' 
  | 'Off-campus casual wear' 
  | 'Event / presentation wear';

export interface WardrobeItem {
  id: string;
  name: string;
  category: Category;
  color: string;
  weather: Weather[];
  occasion: Occasion;
  imageUrl: string;
  usageCount: number;
  lastWornDate?: number;
}

export interface Outfit {
  id: string;
  top?: WardrobeItem;
  bottom?: WardrobeItem;
  shoes?: WardrobeItem;
  outerwear?: WardrobeItem;
  date: number;
  score: number;
  occasion: Occasion;
}

export type View = 'WARDROBE' | 'PLANNER' | 'ADD_ITEM' | 'HISTORY';
