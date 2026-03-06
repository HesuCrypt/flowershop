import ProductGrid from '../components/ProductGrid';

const weddingFlowers = [
  { id: 1, name: 'Bridal Bouquet', price: '₱150', image: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?q=80&w=600&auto=format&fit=crop', description: 'A stunning cascade of white orchids and roses.' },
  { id: 2, name: 'Bridesmaid Posy', price: '₱65', image: 'https://images.unsplash.com/photo-1546198544-776e06246465?q=80&w=600&auto=format&fit=crop', description: 'A delicate posy of blush pink peonies.' },
  { id: 3, name: 'Groom Boutonniere', price: '₱25', image: 'https://images.unsplash.com/photo-1523694576729-dc99e9c0f9b4?q=80&w=600&auto=format&fit=crop', description: 'A single white rose with greenery.' },
  { id: 4, name: 'Centerpiece', price: '₱120', image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=600&auto=format&fit=crop', description: 'A lush, low centerpiece for reception tables.' },
  { id: 5, name: 'Arch Arrangement', price: '₱350', image: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?q=80&w=600&auto=format&fit=crop', description: 'A grand floral arrangement for your ceremony arch.' },
  { id: 6, name: 'Aisle Markers', price: '₱45', image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?q=80&w=600&auto=format&fit=crop', description: 'Small clusters of flowers to line the aisle.' },
];

export default function WeddingFlowers() {
  return (
    <ProductGrid
      title="Wedding Flowers"
      subtitle="Make your special day unforgettable with our bespoke wedding floral designs."
      products={weddingFlowers}
    />
  );
}
