const productImageMap: Record<string, string[]> = {
  grocery: [
    'https://images.unsplash.com/photo-1542838132-92c53300491e',
    'https://images.unsplash.com/photo-1543168256-418811576931',
  ],

  'fruits-vegetables': [
    'https://images.unsplash.com/photo-1540420773420-3366772f4999',
    'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6',
  ],

  'dairy-eggs': [
    'https://images.unsplash.com/photo-1550583724-b2692b85b150',
    'https://images.unsplash.com/photo-1563636619-e9143da7973b',
  ],

  bakery: [
    'https://images.unsplash.com/photo-1509440159596-0249088772ff',
    'https://images.unsplash.com/photo-1549931319-a545dcf3bc73',
  ],

  'meat-seafood': [
    'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f',
    'https://images.unsplash.com/photo-1604503468506-a8da13d82791',
  ],

  snacks: [
    'https://images.unsplash.com/photo-1621939514649-280e2aa6e7d1',
    'https://images.unsplash.com/photo-1566478989037-eec170784d0b',
  ],

  beverages: [
    'https://images.unsplash.com/photo-1544145945-f90425340c7e',
    'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5',
  ],

  'personal-care': [
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b',
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b',
  ],

  'home-kitchen': [
    'https://images.unsplash.com/photo-1556911220-bff31c812dba',
    'https://images.unsplash.com/photo-1556911220-bff31c812dba',
  ],

  'baby-care': [
    'https://images.unsplash.com/photo-1604917877934-07d8d248c7a6',
    'https://images.unsplash.com/photo-1604917877934-07d8d248c7a6',
  ],
};

export const getProductImages = (
  categorySlug: string,
  index: number
): string[] => {
  const images = productImageMap[categorySlug] || productImageMap.grocery;

  return [
    images[index % images.length],
    images[(index + 1) % images.length],
  ];
};