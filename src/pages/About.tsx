import { motion } from 'motion/react';
import AnimatedSection from '../components/AnimatedSection';

export default function About() {
  return (
    <div className="w-full bg-soft-cream">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: 'easeOut' }}
            src="https://images.unsplash.com/photo-1468327768560-75b778cbb551?q=80&w=1920&auto=format&fit=crop"
            alt="About Us"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif text-soft-cream mb-6"
          >
            Our <span className="italic text-primary-pink">Story</span>
          </motion.h1>
        </div>
      </section>

      {/* Content */}
      <AnimatedSection className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h2 className="text-4xl font-serif text-accent-green mb-6">A Passion for Petals</h2>
            <p className="text-text-dark/70 font-sans mb-6 leading-relaxed">
              Founded in 2010, Fleur Boutique began as a small passion project in a tiny studio. Today, we are proud to be one of the city's premier luxury florists, known for our distinctive style and commitment to quality.
            </p>
            <p className="text-text-dark/70 font-sans leading-relaxed">
              Our philosophy is simple: we believe that flowers have the power to transform spaces and elevate moods. Every arrangement we create is a unique work of art, carefully composed to tell a story and evoke emotion.
            </p>
          </div>
          <div className="relative aspect-square rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop"
              alt="Our Shop"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-row-reverse lg:flex-row-reverse">
          <div className="order-2 lg:order-1 relative aspect-square rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop"
              alt="Sourcing Flowers"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl font-serif text-accent-green mb-6">Sustainable Sourcing</h2>
            <p className="text-text-dark/70 font-sans mb-6 leading-relaxed">
              We are deeply committed to sustainability and ethical sourcing. We partner directly with local farms and responsible growers around the world to ensure that our flowers are not only beautiful but also grown with respect for the environment and the people who cultivate them.
            </p>
            <p className="text-text-dark/70 font-sans leading-relaxed">
              By choosing Fleur Boutique, you are supporting a network of passionate growers and sustainable practices that help protect our planet for future generations.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
