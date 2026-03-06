import ProductGrid from '../components/ProductGrid';

const bouquets = [
  { id: 1, name: 'Blush Romance', price: '₱85', image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=600&auto=format&fit=crop', description: 'A romantic blend of pinks and whites.' },
  { id: 2, name: 'Midnight Garden', price: '₱120', image: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=600&auto=format&fit=crop', description: 'Deep, moody hues for a dramatic effect.' },
  { id: 3, name: 'Sunshine Bliss', price: '₱65', image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=600&auto=format&fit=crop', description: 'Bright yellows and oranges to lift the spirit.' },
  { id: 4, name: 'Classic Elegance', price: '₱95', image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?q=80&w=600&auto=format&fit=crop', description: 'Timeless white and green arrangement.' },
  { id: 5, name: 'Pastel Dream', price: '₱75', image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=600&auto=format&fit=crop', description: 'Soft pastel colors for a gentle touch.' },
  { id: 6, name: 'Wildflower Meadow', price: '₱80', image: 'https://images.unsplash.com/photo-1533616688419-b7a585564566?q=80&w=600&auto=format&fit=crop', description: 'A loose, organic arrangement of wildflowers.' },
];

export default function Bouquets() {
  return (
    <ProductGrid
      title="Signature Bouquets"
      subtitle="Expertly crafted arrangements for any occasion."
      products={bouquets}
    />
  );
}
