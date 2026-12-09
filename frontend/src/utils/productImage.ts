export type ProductImageLike = {
  images?: string[];
  category?: string | { slug?: string };
  title?: string;
};

const fallbackAssets: Record<string, string> = {
  grocery: '/assets/products/grocery.svg',
  'fruits-vegetables': '/assets/products/fruits-vegetables.svg',
  'dairy-eggs': '/assets/products/dairy-eggs.svg',
  'personal-care': '/assets/products/personal-care.svg',
  'home-kitchen': '/assets/products/home-kitchen.svg',
  snacks: '/assets/products/snacks.svg',
  beverages: '/assets/products/beverages.svg',
  'baby-care': '/assets/products/baby-care.svg',
};

export const getProductImage = (product: ProductImageLike) => {
  const rawImage = product.images?.find((image) => typeof image === 'string' && image.trim().length > 0);
  if (rawImage && !/(placehold\.co|unsplash|source\.unsplash)/i.test(rawImage)) {
    return rawImage;
  }

  const categoryValue = typeof product.category === 'string' ? product.category : product.category?.slug;
  const categoryKey = String(categoryValue || '').toLowerCase();
  return fallbackAssets[categoryKey] || fallbackAssets.grocery;
};
