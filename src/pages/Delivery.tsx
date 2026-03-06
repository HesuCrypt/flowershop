import { motion } from 'motion/react';
import { Truck, Clock, MapPin, ShieldCheck, Leaf } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

export default function Delivery() {
  return (
    <div className="w-full bg-soft-cream py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-serif text-accent-green mb-6"
        >
          Delivery Information
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-text-dark/70 font-sans max-w-2xl mx-auto"
        >
          We take pride in ensuring your flowers arrive fresh and beautiful, exactly when you need them.
        </motion.p>
      </div>

      <AnimatedSection className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-neutral-beige/50">
          <div className="w-14 h-14 bg-primary-pink/10 rounded-full flex items-center justify-center mb-6">
            <Truck className="text-primary-pink w-7 h-7" />
          </div>
          <h3 className="text-2xl font-serif text-accent-green mb-4">Same-Day Delivery</h3>
          <p className="text-text-dark/70 font-sans leading-relaxed">
            Order before 2:00 PM local time for same-day delivery within our local delivery zones. Orders placed after 2:00 PM will be delivered the following business day.
          </p>
        </div>

        <div className="bg-white p-10 rounded-2xl shadow-sm border border-neutral-beige/50">
          <div className="w-14 h-14 bg-primary-pink/10 rounded-full flex items-center justify-center mb-6">
            <MapPin className="text-primary-pink w-7 h-7" />
          </div>
          <h3 className="text-2xl font-serif text-accent-green mb-4">Delivery Areas</h3>
          <p className="text-text-dark/70 font-sans leading-relaxed">
            We currently deliver to the greater metropolitan area, including downtown, the suburbs, and surrounding counties. Check your zip code at checkout for availability.
          </p>
        </div>

        <div className="bg-white p-10 rounded-2xl shadow-sm border border-neutral-beige/50">
          <div className="w-14 h-14 bg-primary-pink/10 rounded-full flex items-center justify-center mb-6">
            <Clock className="text-primary-pink w-7 h-7" />
          </div>
          <h3 className="text-2xl font-serif text-accent-green mb-4">Scheduled Deliveries</h3>
          <p className="text-text-dark/70 font-sans leading-relaxed">
            Planning ahead? You can schedule a delivery up to 60 days in advance. Select your preferred date during the checkout process.
          </p>
        </div>

        <div className="bg-white p-10 rounded-2xl shadow-sm border border-neutral-beige/50">
          <div className="w-14 h-14 bg-primary-pink/10 rounded-full flex items-center justify-center mb-6">
            <ShieldCheck className="text-primary-pink w-7 h-7" />
          </div>
          <h3 className="text-2xl font-serif text-accent-green mb-4">Freshness Guarantee</h3>
          <p className="text-text-dark/70 font-sans leading-relaxed">
            We guarantee that your flowers will arrive fresh and stay beautiful for at least 7 days. If you're not satisfied, contact us within 24 hours for a replacement.
          </p>
        </div>
      </AnimatedSection>

      {/* Flower Care Tips */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-accent-green rounded-3xl p-12 lg:p-20 text-soft-cream flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="flex items-center space-x-4 mb-6">
              <Leaf className="text-primary-pink w-8 h-8" />
              <h2 className="text-4xl font-serif">Flower Care Tips</h2>
            </div>
            <p className="text-neutral-beige/80 font-sans mb-8 leading-relaxed">
              To keep your blooms looking their best for as long as possible, follow these simple care instructions upon arrival.
            </p>
            <ul className="space-y-6 font-sans">
              <li className="flex items-start">
                <span className="text-primary-pink font-bold mr-4">01.</span>
                <span>Trim the stems at a 45-degree angle under running water.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-pink font-bold mr-4">02.</span>
                <span>Remove any leaves that will fall below the water line in your vase.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-pink font-bold mr-4">03.</span>
                <span>Use the provided flower food packet mixed with room temperature water.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-pink font-bold mr-4">04.</span>
                <span>Change the water every 2-3 days and re-trim the stems slightly.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-pink font-bold mr-4">05.</span>
                <span>Keep flowers away from direct sunlight, drafts, and ripening fruit.</span>
              </li>
            </ul>
          </div>
          <div className="lg:w-1/2 w-full">
             <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop"
                alt="Flower Care"
                className="w-full h-auto rounded-2xl object-cover aspect-square"
                referrerPolicy="no-referrer"
              />
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
