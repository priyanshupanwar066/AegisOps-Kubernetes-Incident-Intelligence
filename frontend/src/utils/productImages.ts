// Generate professional product images using a reliable image service
// Maps product categories to image URLs from Unsplash

const UNSPLASH_API_KEY = 'YOUR_UNSPLASH_KEY'; // Can be left empty for basic URL construction

export const getCategoryImageMap = (): Record<string, string[]> => {
  return {
    grocery: [
      'https://images.unsplash.com/photo-1599599810694-b5ac4dd90e80?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599810291-e57f7c0f297f?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599811035-0ef05388fd51?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599811545-cebf1b563c18?w=500&h=500&fit=crop',
    ],
    'fruits-vegetables': [
      'https://images.unsplash.com/photo-1599599810875-0b3f0e0aeb45?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599812694-5e6a0e8f50a0?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599812694-5e6a0e8f50a0?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599810999-e5c78d6ee2c0?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599814054-62c6b5c8cc4b?w=500&h=500&fit=crop',
    ],
    'dairy-eggs': [
      'https://images.unsplash.com/photo-1600788453090-d0ffc2c95b9f?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1605152212624-960f3fb1ebbf?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1521331379-11a2e27e59d7?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599810540-5b03c1dfa48f?w=500&h=500&fit=crop',
    ],
    bakery: [
      'https://images.unsplash.com/photo-1599599811694-08b1d2fb7a97?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599812149-41b88d99e8be?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=500&fit=crop',
    ],
    'meat-seafood': [
      'https://images.unsplash.com/photo-1599599810694-b5ac4dd90e80?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599810291-e57f7c0f297f?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=500&fit=crop',
    ],
    snacks: [
      'https://images.unsplash.com/photo-1599599810913-bedb414bda5b?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1585238341710-57b0fbf2b50b?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1582080169979-e132138e8b4b?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1585238341733-3a3a1b2a3a3a?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1599599810999-e5c78d6ee2c0?w=500&h=500&fit=crop',
    ],
    beverages: [
      'https://images.unsplash.com/photo-1599599810694-b5ac4dd90e80?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1513558161892-319613bb5c5f?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1585518419759-05b1efc99247?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1552051910-efb37de54bf7?w=500&h=500&fit=crop',
    ],
    'personal-care': [
      'https://images.unsplash.com/photo-1599599810694-b5ac4dd90e80?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1584308666744-24d5f50f6cdc?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1596644564346-1c8a48c52b3c?w=500&h=500&fit=crop',
    ],
    'home-kitchen': [
      'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1595521622762-d934f72c51b0?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1610033473959-ca870b9e0b00?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1606787620384-aea07bcff605?w=500&h=500&fit=crop',
    ],
    'baby-care': [
      'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1585423449481-d2bc69e3d5ce?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1584308666744-24d5f50f6cdc?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1596703215014-c1d0e13c1da2?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=500&h=500&fit=crop',
    ],
  };
};

export const getProductImage = (category: string, productIndex: number): string => {
  const categoryMap = getCategoryImageMap();
  const images = categoryMap[category.toLowerCase()] || categoryMap.grocery;
  return images[productIndex % images.length];
};

// Fallback image for errors
export const getFallbackImage = (): string => {
  return 'https://via.placeholder.com/500x500?text=Product+Image';
};

// Generate an array of product images
export const generateProductImages = (category: string, count: number = 3): string[] => {
  const images: string[] = [];
  for (let i = 0; i < count; i++) {
    images.push(getProductImage(category, i));
  }
  return images;
};
