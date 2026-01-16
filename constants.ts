import { Product, Deal, Review } from './types';

export const DEALS: Deal[] = [
  {
    id: 'deal-1',
    title: 'The Scrunchie Stack',
    items: ['5 Scrunchies', '1 Earring'],
    price: 399,
    originalPrice: 450,
    image: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: 'deal-2',
    title: 'The Balanced Mix',
    items: ['2 Scrunchies', '2 Bows', '1 Earring'],
    price: 350,
    originalPrice: 400,
    image: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: 'deal-3',
    title: 'The Essential Trio',
    items: ['1 Scrunchie', '1 Bow', '1 Earring'],
    price: 220,
    originalPrice: 280,
    image: 'https://picsum.photos/400/300?random=3'
  }
];

export const PRODUCTS: Product[] = [
  // Earrings
  {
    id: 'e1',
    name: 'Crystal Drop Earrings',
    price: 150,
    description: 'Elegant crystal drops perfect for evening wear.',
    category: 'earrings',
    image: "/products/earring1.jpg"
   
  },
  {
    id: 'e2',
    name: 'Gold Hoops',
    price: 120,
    description: 'Classic gold hoops for everyday elegance.',
    category: 'earrings',
    image: 'https://picsum.photos/400/400?random=11'
  },
  {
    id: 'e3',
    name: 'Pearl Studs',
    price: 100,
    description: 'Timeless pearl studs that go with everything.',
    category: 'earrings',
    image: 'https://picsum.photos/400/400?random=12'
  },
  {
    id: 'e4',
    name: 'Floral Statement Earrings',
    price: 180,
    description: 'Bold floral designs to make you stand out.',
    category: 'earrings',
    image: 'https://picsum.photos/400/400?random=13'
  },
  // Scrunchies
  {
    id: 's1',
    name: 'Silk Satin Scrunchie',
    price: 70,
    description: 'Soft silk satin to protect your hair from breakage.',
    category: 'scrunchies',
    image: 'https://picsum.photos/400/400?random=20',
    colors: ['Red', 'Yellow', 'Maroon', 'Pink', 'Brown']
  },
  {
    id: 's2',
    name: 'Velvet Luxe Scrunchie',
    price: 70,
    description: 'Premium velvet texture for a sophisticated look.',
    category: 'scrunchies',
    image: 'https://picsum.photos/400/400?random=21',
    colors: ['Red', 'Maroon', 'Pink']
  },
  {
    id: 's3',
    name: 'Floral Print Scrunchie',
    price: 70,
    description: 'Cute floral patterns for sunny days.',
    category: 'scrunchies',
    image: 'https://picsum.photos/400/400?random=22',
    colors: ['Yellow', 'Pink', 'Brown']
  },
  // Bows
  {
    id: 'b1',
    name: 'Classic Ribbon Bow',
    price: 70,
    description: 'A classic ribbon bow to add charm to any hairstyle.',
    category: 'bows',
    image: 'https://picsum.photos/400/400?random=30'
  },
  {
    id: 'b2',
    name: 'Oversized Satin Bow',
    price: 70,
    description: 'Make a statement with this oversized satin bow.',
    category: 'bows',
    image: 'https://picsum.photos/400/400?random=31'
  },
  {
    id: 'b3',
    name: 'Clip-on Bow',
    price: 70,
    description: 'Easy to wear clip-on bow for instant style.',
    category: 'bows',
    image: 'https://picsum.photos/400/400?random=32'
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Ayesha K.',
    rating: 5,
    comment: 'The scrunchies are so soft and the colors are vibrant! Loved the packaging.',
    date: '2023-10-15'
  },
  {
    id: 'r2',
    name: 'Fatima Z.',
    rating: 5,
    comment: 'Amazing quality earrings. They look exactly like the pictures.',
    date: '2023-11-02'
  },
  {
    id: 'r3',
    name: 'Sana M.',
    rating: 4,
    comment: 'Great deals. The bundle with the bow and scrunchie is perfect for gifts.',
    date: '2023-12-10'
  }
];

export const CONTACT_INFO = {
  whatsapp: '031359247484',
  email: 'blingist.pk@gmail.com',
  instagram: '@blingist.pk',
  instagramUrl: 'https://instagram.com/blingist.pk'
};