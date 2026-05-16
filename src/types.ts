export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  isVeg?: boolean;
}

export type MenuCategory = 
  | 'Starters' 
  | 'Soups' 
  | 'Main Course' 
  | 'Biryani' 
  | 'Fast Food' 
  | 'Desserts' 
  | 'Beverages' 
  | 'Family Combos';
