export type Category =
  | 'Burgers'
  | 'Pizza'
  | 'Sandwiches'
  | 'Fries'
  | 'Chicken'
  | 'Drinks';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  popularity: number;
  category: Category;
  image: string;
  tags: string[];
  bestseller?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

const img = (id: string, q = 'auto', w = 800) =>
  `https://images.unsplash.com/${id}?q=${q}&w=${w}&auto=format&fit=crop`;

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Smash Double Burger',
    description: 'Two juicy beef patties, melted cheddar, caramelized onions and house smash sauce.',
    price: 9.49,
    oldPrice: 11.99,
    rating: 4.9,
    reviews: 412,
    popularity: 98,
    category: 'Burgers',
    image: img('photo-1568901346375-23c9450c58cd'),
    tags: ['Bestseller', 'Cheesy'],
    bestseller: true,
  },
  {
    id: 'p2',
    name: 'Flame Whopper Burger',
    description: 'Flame-grilled quarter pounder, crisp lettuce, tomato, pickles and signature sauce.',
    price: 8.99,
    rating: 4.7,
    reviews: 286,
    popularity: 88,
    category: 'Burgers',
    image: img('photo-1571091718767-18b5b1457add'),
    tags: ['Flame-grilled'],
    bestseller: true,
  },
  {
    id: 'p3',
    name: 'Bacon Blue Burger',
    description: 'Smoky bacon, blue cheese crumble, onion jam and arugula on a brioche bun.',
    price: 11.49,
    rating: 4.8,
    reviews: 197,
    popularity: 82,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?q=80&w=1220&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    tags: ['Premium'],
  },
  {
    id: 'p4',
    name: 'Crispy Chicken Burger',
    description: 'Buttermilk-fried chicken, slaw, pickles and spicy mayo in a soft potato bun.',
    price: 8.49,
    rating: 4.6,
    reviews: 233,
    popularity: 85,
    category: 'Burgers',
    image: img('photo-1606755962773-d324e0a13086'),
    tags: ['Spicy'],
  },
  {
    id: 'p5',
    name: 'Margherita Pizza',
    description: 'Wood-fired sourdough crust, San Marzano tomato, fresh mozzarella and basil.',
    price: 12.99,
    rating: 4.9,
    reviews: 521,
    popularity: 95,
    category: 'Pizza',
image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    tags: ['Bestseller', 'Veggie'],
    bestseller: true,
  },
  {
    id: 'p6',
    name: 'Pepperoni Feast Pizza',
    description: 'Double pepperoni, mozzarella blend and a zesty tomato base. A crowd favorite.',
    price: 14.49,
    oldPrice: 16.99,
    rating: 4.8,
    reviews: 388,
    popularity: 91,
    category: 'Pizza',
    image: img('photo-1565299624946-b28f40a0ae38'),
    tags: ['Bestseller'],
    bestseller: true,
  },
  {
    id: 'p7',
    name: 'BBQ Chicken Pizza',
    description: 'Smoky BBQ sauce, grilled chicken, red onion, cilantro and a cheese pull for days.',
    price: 13.99,
    rating: 4.7,
    reviews: 214,
    popularity: 79,
    category: 'Pizza',
    image: img('photo-1513104890138-7c749659a591'),
    tags: ['Smoky'],
  },
  {
    id: 'p8',
    name: 'Veggie Supreme Pizza',
    description: 'Bell peppers, mushrooms, olives, onion, sweet corn and extra mozzarella.',
    price: 12.49,
    rating: 4.5,
    reviews: 156,
    popularity: 68,
    category: 'Pizza',
    image: img('photo-1574071318508-1cdbab80d002'),
    tags: ['Veggie'],
  },
  {
    id: 'p9',
    name: 'Philly Cheesesteak Sub',
    description: 'Shaved steak, molten cheese, sautéed peppers and onions on a toasted hoagie.',
    price: 10.99,
    rating: 4.8,
    reviews: 176,
    popularity: 84,
    category: 'Sandwiches',
image: 'https://images.unsplash.com/photo-1702119614788-bae35a7be313?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    tags: ['Bestseller'],
    bestseller: true,
  },
  {
    id: 'p10',
    name: 'Club Chicken Sandwich',
    description: 'Grilled chicken, bacon, lettuce, tomato and avocado on triple-deck toast.',
    price: 9.49,
    rating: 4.6,
    reviews: 142,
    popularity: 72,
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1734769853702-c7444c039c8c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    tags: ['Fresh'],
  },
  {
    id: 'p11',
    name: 'Pulled Pork Sub',
    description: 'Slow-smoked pork, tangy BBQ glaze, coleslaw and pickles in a soft sub roll.',
    price: 10.49,
    rating: 4.5,
    reviews: 98,
    popularity: 64,
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1696800849224-2049bf461a7f?q=80&w=691&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    tags: ['Smoky'],
  },
  {
    id: 'p12',
    name: 'Loaded Truffle Fries',
    description: 'Hand-cut fries tossed in truffle oil, parmesan and fresh parsley.',
    price: 6.49,
    oldPrice: 7.99,
    rating: 4.9,
    reviews: 341,
    popularity: 93,
    category: 'Fries',
    image: 'https://images.unsplash.com/photo-1684815495679-f6e6bc0634ec?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    tags: ['Bestseller', 'Loaded'],
    bestseller: true,
  },
  {
    id: 'p13',
    name: 'Classic Salted Fries',
    description: 'Golden, crispy and perfectly salted. The perfect side for any meal.',
    price: 3.99,
    rating: 4.6,
    reviews: 502,
    popularity: 87,
    category: 'Fries',
    image: img('photo-1576107232684-1279f390859f'),
    tags: ['Classic'],
  },
  {
    id: 'p14',
    name: 'Cheese Bacon Fries',
    description: 'Crispy fries smothered in cheese sauce and topped with crispy bacon bits.',
    price: 7.49,
    rating: 4.8,
    reviews: 223,
    popularity: 81,
    category: 'Fries',
    image: 'https://images.unsplash.com/photo-1762284513031-3d7ad15562bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    tags: ['Loaded', 'Cheesy'],
  },
  {
    id: 'p15',
    name: 'Buttermilk Fried Chicken',
    description: '8-hour marinated chicken, double-breaded and fried to golden perfection.',
    price: 11.99,
    rating: 4.9,
    reviews: 389,
    popularity: 96,
    category: 'Chicken',
    image: 'https://images.unsplash.com/photo-1730900737724-5b752e1ed3dd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    tags: ['Bestseller', 'Crispy'],
    bestseller: true,
  },
  {
    id: 'p16',
    name: 'Spicy Nashville Tenders',
    description: 'Cayenne-rubbed tenders with a fiery kick. Served with ranch dip.',
    price: 9.99,
    rating: 4.7,
    reviews: 261,
    popularity: 78,
    category: 'Chicken',
    image: img('photo-1606755962773-d324e0a13086'),
    tags: ['Spicy'],
  },
  {
    id: 'p17',
    name: 'Honey Garlic Wings',
    description: 'Sticky honey-garlic glazed wings with a sweet and savory crunch.',
    price: 10.49,
    rating: 4.8,
    reviews: 188,
    popularity: 76,
    category: 'Chicken',
    image: img('photo-1567620832903-9fc6debc209f'),
    tags: ['Sweet'],
  },
  {
    id: 'p18',
    name: 'Fresh Lemonade',
    description: 'Hand-squeezed lemons, lightly sweetened and served over crushed ice.',
    price: 3.49,
    rating: 4.6,
    reviews: 142,
    popularity: 70,
    category: 'Drinks',
    image: img('photo-1437418747212-8d9709afab22'),
    tags: ['Fresh'],
  },
  {
    id: 'p19',
    name: 'Classic Cola Float',
    description: 'Ice-cold cola topped with a scoop of vanilla bean ice cream.',
    price: 4.49,
    rating: 4.7,
    reviews: 119,
    popularity: 66,
    category: 'Drinks',
    image: img('photo-1554866585-cd94860890b7'),
    tags: ['Fizzy'],
  },
  {
    id: 'p20',
    name: 'Mango Smoothie',
    description: 'Blended mango, yogurt and a hint of honey. Tropical and refreshing.',
    price: 5.49,
    rating: 4.8,
    reviews: 204,
    popularity: 74,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1697642452436-9c40773cbcbb?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    tags: ['Fresh'],
  },
];

export const categories: { name: Category; description: string; image: string }[] = [
  { name: 'Burgers', description: 'Flame-grilled & stacked', image: img('photo-1568901346375-23c9450c58cd', 'auto', 600) },
  { name: 'Pizza', description: 'Wood-fired slices', image: img('photo-1565299624946-b28f40a0ae38', 'auto', 600) },
  { name: 'Chicken', description: 'Crispy & juicy', image: 'https://plus.unsplash.com/premium_photo-1661419883163-bb4df1c10109?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'},
  { name: 'Sandwiches', description: 'Stacked & toasted', image: 'https://plus.unsplash.com/premium_photo-1738802845911-809a01acfa50?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'},
  { name: 'Fries', description: 'Loaded & crispy', image: img('photo-1576107232684-1279f390859f', 'auto', 600) },
  { name: 'Drinks', description: 'Cool & refreshing', image: img('photo-1437418747212-8d9709afab22', 'auto', 600) },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Mitchell',
    role: 'Food Blogger',
    avatar: 'https://i.pravatar.cc/120?img=47',
    rating: 5,
    comment: 'The Smash Double Burger is the best in the city. Juicy, cheesy and the smash sauce is unreal. I come back every week!',
    date: '2 days ago',
  },
  {
    id: 't2',
    name: 'Marcus Lee',
    role: 'Regular Customer',
    avatar: 'https://i.pravatar.cc/120?img=12',
    rating: 5,
    comment: 'Ordered the pepperoni pizza and truffle fries for a movie night. Everything arrived hot and fresh. The cheese pull was legendary.',
    date: '5 days ago',
  },
  {
    id: 't3',
    name: 'Aisha Khan',
    role: 'Student',
    avatar: 'https://i.pravatar.cc/120?img=32',
    rating: 4,
    comment: 'Affordable, fast and genuinely delicious. The honey garlic wings are my favorite. Wish they had more veggie options though.',
    date: '1 week ago',
  },
  {
    id: 't4',
    name: 'Diego Ramirez',
    role: 'Local Chef',
    avatar: 'https://i.pravatar.cc/120?img=15',
    rating: 5,
    comment: 'As a chef myself, I appreciate the quality. Fresh ingredients, bold flavors and consistent execution. Ember & Oil sets the bar.',
    date: '1 week ago',
  },
  {
    id: 't5',
    name: 'Emily Chen',
    role: 'Marketing Manager',
    avatar: 'https://i.pravatar.cc/120?img=45',
    rating: 5,
    comment: 'The Philly cheesesteak is incredible. The app made ordering effortless and the food arrived in under 20 minutes. Highly recommend.',
    date: '2 weeks ago',
  },
  {
    id: 't6',
    name: 'Tom Walker',
    role: 'Delivery Rider',
    avatar: 'https://i.pravatar.cc/120?img=8',
    rating: 4,
    comment: 'I deliver their food and I can never resist grabbing a classic fries on the way. Smells amazing every single time.',
    date: '2 weeks ago',
  },
];

export const offers = [
  {
    id: 'o1',
    title: 'BOGO Tuesday',
    subtitle: 'Buy One Get One Free',
    description: 'On all burgers every Tuesday. Dine-in or pickup only.',
    badge: 'Today Only',
    image: img('photo-1568901346375-23c9450c58cd', 'auto', 700),
    accent: 'from-ember-500 to-flame-500',
  },
  {
    id: 'o2',
    title: 'Family Feast',
    subtitle: '$29.99',
    description: '2 large pizzas + loaded fries + 4 drinks. Feeds the whole crew.',
    badge: 'Save 25%',
    image: img('photo-1565299624946-b28f40a0ae38', 'auto', 700),
    accent: 'from-flame-600 to-charcoal-900',
  },
];
