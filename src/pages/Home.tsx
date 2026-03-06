import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const featuredBouquets = [
  { id: 1, name: 'Blush Romance', price: '₱85', image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=600&auto=format&fit=crop' },
  { id: 2, name: 'Midnight Garden', price: '₱120', image: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=600&auto=format&fit=crop' },
  { id: 3, name: 'Sunshine Bliss', price: '₱65', image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=600&auto=format&fit=crop' },
  { id: 4, name: 'Classic Elegance', price: '₱95', image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?q=80&w=600&auto=format&fit=crop' },
];

const categories = [
  { name: 'Wedding', image: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?q=80&w=600&auto=format&fit=crop', link: '/wedding' },
  { name: 'Birthday', image: 'https://images.unsplash.com/photo-1533616688419-b7a585564566?q=80&w=600&auto=format&fit=crop', link: '/birthday' },
  { name: 'Anniversary', image: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?q=80&w=600&auto=format&fit=crop', link: '/bouquets' },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: 'easeOut' }}
            src="https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?q=80&w=1920&auto=format&fit=crop"
            alt="Luxury Flowers"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif text-soft-cream mb-6 leading-tight"
          >
            Artistry in Every <span className="italic text-primary-pink">Petal</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg md:text-xl text-neutral-beige mb-10 font-sans max-w-2xl mx-auto"
          >
            Curated floral arrangements for life's most beautiful moments. Delivered fresh, designed with love.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <Link
              to="/flowers"
              className="inline-flex items-center px-8 py-4 bg-primary-pink text-text-dark font-medium rounded-full hover:bg-white transition-colors duration-300"
            >
              Shop Collection <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Bouquets */}
      <AnimatedSection className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-accent-green mb-4">Signature Bouquets</h2>
          <p className="text-text-dark/70 font-sans max-w-2xl mx-auto">
            Discover our most loved arrangements, handcrafted by our artisan florists.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredBouquets.map((bouquet, index) => (
            <motion.div
              key={bouquet.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4">
                <img
                  src={bouquet.image}
                  alt={bouquet.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm text-text-dark px-6 py-2 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 font-medium text-sm">
                  Quick View
                </button>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-xl text-accent-green mb-1">{bouquet.name}</h3>
                <p className="font-sans text-text-dark/70">{bouquet.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/bouquets" className="inline-block border-b-2 border-primary-pink text-accent-green font-medium pb-1 hover:text-primary-pink transition-colors">
            View All Bouquets
          </Link>
        </div>
      </AnimatedSection>

      {/* Categories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="relative h-[400px] rounded-2xl overflow-hidden group"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-3xl font-serif text-white mb-2">{category.name}</h3>
                  <Link
                    to={category.link}
                    className="inline-flex items-center text-soft-cream hover:text-primary-pink transition-colors"
                  >
                    Shop Now <ArrowRight className="ml-2" size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <AnimatedSection className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=800&auto=format&fit=crop"
                alt="Florist at work"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary-pink rounded-full -z-10 blur-3xl opacity-30" />
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-accent-green mb-6 leading-tight">
              Crafting Beauty Since <span className="italic text-primary-pink">2010</span>
            </h2>
            <p className="text-text-dark/70 font-sans mb-6 leading-relaxed">
              At Fleur Boutique, we believe that every flower tells a story. Our passionate team of artisan florists carefully selects each bloom to create arrangements that speak volumes when words aren't enough.
            </p>
            <p className="text-text-dark/70 font-sans mb-8 leading-relaxed">
              From intimate gatherings to grand celebrations, we bring your floral visions to life with unparalleled attention to detail and a commitment to sustainable sourcing.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center px-8 py-4 border border-accent-green text-accent-green font-medium rounded-full hover:bg-accent-green hover:text-white transition-colors duration-300"
            >
              Discover Our Story
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <section className="py-24 bg-accent-green text-soft-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif mb-16">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Jenkins', text: 'The most beautiful wedding flowers I could have ever imagined. The team understood my vision perfectly.' },
              { name: 'Michael Chen', text: 'Ordered a birthday bouquet for my wife and she was absolutely thrilled. The quality is unmatched.' },
              { name: 'Emma Thompson', text: 'Their attention to detail and customer service is incredible. My go-to florist for every occasion.' }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="bg-white/5 p-8 rounded-2xl backdrop-blur-sm"
              >
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="text-primary-pink fill-primary-pink w-5 h-5" />
                  ))}
                </div>
                <p className="font-serif text-lg mb-6 italic">"{testimonial.text}"</p>
                <p className="font-sans text-sm tracking-widest uppercase text-neutral-beige/70">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
