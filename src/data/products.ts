export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  image: string;
  description: string;
  inStock: boolean;
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Luminous Silk Foundation',
    brand: 'Armani Beauty',
    category: 'Makeup',
    price: 18500,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop',
    description: 'An award-winning, oil-free foundation that delivers buildable, medium coverage and a luminous, glowy-skin finish for a natural makeup look.',
    inStock: true,
    isNew: true,
  },
  {
    id: '2',
    name: 'Advanced Night Repair Serum',
    brand: 'Estee Lauder',
    category: 'Skin',
    price: 24000,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop',
    description: 'A deep- and fast-penetrating face serum that reduces the look of multiple signs of aging for a smoother, younger, more radiant, and even-toned look.',
    inStock: true,
  },
  {
    id: '3',
    name: 'Color Sensational Lipstick',
    brand: 'Maybelline',
    category: 'Makeup',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop',
    description: 'Achieve crisp and vibrant color with our supremely sensational lipstick. Precious honey nectar leaves a sensuous finish.',
    inStock: true,
  },
  {
    id: '4',
    name: 'Elvive Extraordinary Oil',
    brand: 'L\'Oreal',
    category: 'Hair',
    price: 4200,
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=800&auto=format&fit=crop',
    description: 'A hair oil treatment that hydrates and nourishes to transform dry, lifeless hair to soft and lustrous in just one wash.',
    inStock: false,
  },
  {
    id: '5',
    name: 'True Match Super-Blendable Foundation',
    brand: 'L\'Oreal',
    category: 'Makeup',
    price: 5800,
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop',
    description: 'Formulated with precise match technology to precisely match your skin\'s tone and undertone.',
    inStock: true,
    isNew: true,
  },
  {
    id: '6',
    name: 'Moisture Surge 100H',
    brand: 'Clinique',
    category: 'Skin',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=800&auto=format&fit=crop',
    description: 'An oil-free gel-cream moisturizer that keeps skin hydrated even after washing your face.',
    inStock: true,
  },
  {
    id: '7',
    name: 'Olaplex No. 7 Bonding Oil',
    brand: 'Olaplex',
    category: 'Hair',
    price: 9500,
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop',
    description: 'A highly-concentrated, weightless reparative styling oil that dramatically increases shine, softness, and color vibrancy.',
    inStock: true,
  },
  {
    id: '8',
    name: 'Touche Eclat All-Over Brightening Pen',
    brand: 'YSL Beauty',
    category: 'Makeup',
    price: 14000,
    image: 'https://images.unsplash.com/photo-1512496015851-a1c825b27256?q=80&w=800&auto=format&fit=crop',
    description: 'A light-reflecting, brightening, and hydrating concealer pen that gives a radiant, natural finish.',
    inStock: true,
    isNew: true,
  }
];
