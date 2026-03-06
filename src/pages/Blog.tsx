import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const blogPosts = [
  {
    id: 1,
    title: 'The Ultimate Guide to Wedding Flowers',
    excerpt: 'Planning your big day? Discover the most popular wedding flowers, their meanings, and how to choose the perfect blooms for your season.',
    image: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?q=80&w=800&auto=format&fit=crop',
    date: 'May 15, 2024',
    author: 'Emma Watson',
    category: 'Weddings'
  },
  {
    id: 2,
    title: 'How to Make Your Cut Flowers Last Longer',
    excerpt: 'Learn the florist secrets to extending the life of your beautiful bouquets. Simple tips and tricks for fresh, vibrant flowers.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop',
    date: 'June 02, 2024',
    author: 'Sarah Jenkins',
    category: 'Care Tips'
  },
  {
    id: 3,
    title: 'The Language of Flowers: What Your Bouquet Says',
    excerpt: 'Did you know every flower has a meaning? Uncover the hidden messages behind roses, lilies, peonies, and more.',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=800&auto=format&fit=crop',
    date: 'July 10, 2024',
    author: 'Michael Chen',
    category: 'Inspiration'
  },
  {
    id: 4,
    title: 'Best Flowers for a Summer Birthday',
    excerpt: 'Celebrate summer birthdays with bright, cheerful, and heat-resistant flowers that capture the essence of the season.',
    image: 'https://images.unsplash.com/photo-1503431128871-161c6d4638ac?q=80&w=800&auto=format&fit=crop',
    date: 'August 05, 2024',
    author: 'Emma Watson',
    category: 'Birthdays'
  },
  {
    id: 5,
    title: 'Sustainable Floristry: Our Commitment',
    excerpt: 'Read about our journey towards eco-friendly practices, from sourcing local blooms to using biodegradable packaging.',
    image: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?q=80&w=800&auto=format&fit=crop',
    date: 'September 12, 2024',
    author: 'Sarah Jenkins',
    category: 'Behind the Scenes'
  },
  {
    id: 6,
    title: 'Fall Floral Trends to Watch',
    excerpt: 'Embrace the cozy season with rich colors, dried elements, and textured arrangements. See what is trending this autumn.',
    image: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=800&auto=format&fit=crop',
    date: 'October 01, 2024',
    author: 'Michael Chen',
    category: 'Trends'
  }
];

export default function Blog() {
  return (
    <div className="w-full bg-soft-cream py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-serif text-accent-green mb-6"
        >
          The Floral Journal
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-text-dark/70 font-sans max-w-2xl mx-auto"
        >
          Stories, tips, and inspiration from our expert florists.
        </motion.p>
      </div>

      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-beige/50 group flex flex-col h-full"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-primary-pink uppercase tracking-wide">
                  {post.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center text-xs text-text-dark/50 mb-4 space-x-4 font-sans">
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {post.date}
                  </div>
                  <div className="flex items-center">
                    <User size={14} className="mr-1" />
                    {post.author}
                  </div>
                </div>
                <h2 className="text-2xl font-serif text-accent-green mb-3 group-hover:text-primary-pink transition-colors">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h2>
                <p className="text-text-dark/70 font-sans text-sm leading-relaxed mb-6 flex-grow">
                  {post.excerpt}
                </p>
                <Link
                  to={`/blog/${post.id}`}
                  className="inline-flex items-center text-accent-green font-medium hover:text-primary-pink transition-colors text-sm mt-auto"
                >
                  Read Article <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
