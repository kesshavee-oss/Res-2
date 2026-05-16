import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 's1',
    name: 'Paneer Tikka',
    description: 'Classic grilled paneer cubes marinated in yogurt and spices.',
    price: 249,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },
  {
    id: 's2',
    name: 'Chicken 65',
    description: 'Spicy, deep-fried chicken chunks with curry leaves.',
    price: 299,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=800&auto=format&fit=crop',
    isVeg: false,
  },
  {
    id: 's3',
    name: 'Hara Bhara Kabab',
    description: 'Healthy and delicious green vegetable patties.',
    price: 219,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1626776876729-bab4369a5a54?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },

  // Soups
  {
    id: 'sp1',
    name: 'Tomato Soup',
    description: 'Rich and creamy tomato base served with crunchy croutons.',
    price: 149,
    category: 'Soups',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },
  {
    id: 'sp2',
    name: 'Hot & Sour Chicken Soup',
    description: 'Zesty and spicy soup filled with chicken and veggies.',
    price: 179,
    category: 'Soups',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?q=80&w=800&auto=format&fit=crop',
    isVeg: false,
  },

  // Main Course
  {
    id: 'mc1',
    name: 'Butter Chicken',
    description: 'Tender chicken in a velvety tomato and butter based gravy.',
    price: 449,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800&auto=format&fit=crop',
    isVeg: false,
  },
  {
    id: 'mc2',
    name: 'Dal Makhani',
    description: 'Overnight cooked black lentils with cream and butter.',
    price: 329,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },
  {
    id: 'mc3',
    name: 'Kadai Paneer',
    description: 'Paneer cooked with bell peppers and freshly ground spices.',
    price: 369,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },

  // Biryani
  {
    id: 'b1',
    name: 'Hyderabadi Chicken Biryani',
    description: 'Authentic spice-imbued basmati rice with tender chicken.',
    price: 399,
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=800&auto=format&fit=crop',
    isVeg: false,
  },
  {
    id: 'b2',
    name: 'Veg Dum Biryani',
    description: 'Fragrant rice layered with seasonal vegetables and herbs.',
    price: 329,
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },

  // Fast Food
  {
    id: 'ff1',
    name: 'Classic Veg Burger',
    description: 'Crispy patty with fresh veggies and our secret sauce.',
    price: 189,
    category: 'Fast Food',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },
  {
    id: 'ff2',
    name: 'Alfredo Pasta',
    description: 'Creamy white sauce pasta with mushrooms and herbs.',
    price: 279,
    category: 'Fast Food',
    image: 'https://images.unsplash.com/photo-1645112481338-35624bfbc7ae?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },

  // Desserts
  {
    id: 'd1',
    name: 'Gulab Jamun (2pcs)',
    description: 'Soft milk solids dumplings dipped in cardamom sugar syrup.',
    price: 129,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1590082800456-65be793086eb?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },
  {
    id: 'd2',
    name: 'Sizzling Brownie',
    description: 'Hot brownie served on a sizzler plate with vanilla ice cream.',
    price: 249,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },

  // Beverages
  {
    id: 'bv1',
    name: 'Mango Lassi',
    description: 'Refreshing yogurt drink blended with sweet mangoes.',
    price: 129,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1571006682919-63a238e8317d?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },
  {
    id: 'bv2',
    name: 'Mint Lime Soda',
    description: 'Fresh lime and mint muddled with chilled soda.',
    price: 99,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },

  // Family Combos
  {
    id: 'fc1',
    name: 'Family Feast Veg',
    description: 'Dal Makhani, Kadai Paneer, 4 Butter Naan, Rice, & 4 Gulab Jamun.',
    price: 1299,
    category: 'Family Combos',
    image: 'https://images.unsplash.com/photo-1585937421612-70a0f295561a?q=80&w=800&auto=format&fit=crop',
    isVeg: true,
  },
  {
    id: 'fc2',
    name: 'Tandoori Platters Mix',
    description: 'Combo of Chicken Tikka, Seekh Kabab, and Fish Tikka.',
    price: 1499,
    category: 'Family Combos',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=800&auto=format&fit=crop',
    isVeg: false,
  },
];
