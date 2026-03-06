import ProductGrid from '../components/ProductGrid';

const birthdayFlowers = [
  { id: 1, name: 'Birthday Surprise', price: '₱75', image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=600&auto=format&fit=crop', description: 'A vibrant mix of seasonal flowers.' },
  { id: 2, name: 'Sweet Sixteen', price: '₱60', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=600&auto=format&fit=crop', description: 'Soft pinks and whites for a sweet celebration.' },
  { id: 3, name: 'Milestone Celebration', price: '₱110', image: 'https://images.unsplash.com/photo-1507004055561-1188383f0c3f?q=80&w=600&auto=format&fit=crop', description: 'A grand arrangement for a major milestone.' },
  { id: 4, name: 'Cheerful Daisies', price: '₱45', image: 'https://images.unsplash.com/photo-1523694576729-dc99e9c0f9b4?q=80&w=600&auto=format&fit=crop', description: 'A happy bouquet of bright gerbera daisies.' },
  { id: 5, name: 'Elegant Orchids', price: '₱85', image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?q=80&w=600&auto=format&fit=crop', description: 'A sophisticated potted orchid plant.' },
  { id: 6, name: 'Party Time', price: '₱55', image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=600&auto=format&fit=crop', description: 'A fun, colorful arrangement with a balloon.' },
];

export default function BirthdayFlowers() {
  return (
    <ProductGrid
      title="Birthday Flowers"
      subtitle="Celebrate another year with a beautiful bouquet."
      products={birthdayFlowers}
    />
  );
}
