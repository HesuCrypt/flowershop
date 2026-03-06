import ProductGrid from '../components/ProductGrid';

const flowers = [
  { id: 1, name: 'Peony Perfection', price: '₱45', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=600&auto=format&fit=crop', description: 'Freshly cut pink peonies.' },
  { id: 2, name: 'White Lilies', price: '₱35', image: 'https://images.unsplash.com/photo-1596438459194-f28bf75128fb?q=80&w=600&auto=format&fit=crop', description: 'Elegant and fragrant white lilies.' },
  { id: 3, name: 'Red Roses', price: '₱55', image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?q=80&w=600&auto=format&fit=crop', description: 'Classic long-stemmed red roses.' },
  { id: 4, name: 'Sunflowers', price: '₱30', image: 'https://images.unsplash.com/photo-1597826361845-533616688419?q=80&w=600&auto=format&fit=crop', description: 'Bright and cheerful sunflowers.' },
  { id: 5, name: 'Tulip Mix', price: '₱40', image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=600&auto=format&fit=crop', description: 'A colorful assortment of spring tulips.' },
  { id: 6, name: 'Hydrangea', price: '₱50', image: 'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?q=80&w=600&auto=format&fit=crop', description: 'Voluminous blue hydrangeas.' },
];

export default function Flowers() {
  return (
    <ProductGrid
      title="All Flowers"
      subtitle="Browse our complete collection of fresh, seasonal blooms."
      products={flowers}
    />
  );
}
