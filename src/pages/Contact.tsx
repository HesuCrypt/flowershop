import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

export default function Contact() {
  return (
    <div className="w-full bg-soft-cream py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-serif text-accent-green mb-6"
        >
          Get in Touch
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-text-dark/70 font-sans max-w-2xl mx-auto"
        >
          Have a question about an order, or want to discuss flowers for your upcoming event? We'd love to hear from you.
        </motion.p>
      </div>

      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif text-accent-green mb-8">Visit Our Boutique</h2>
              <div className="space-y-6 font-sans text-text-dark/80">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-pink/10 p-3 rounded-full shrink-0">
                    <MapPin className="text-primary-pink w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-accent-green text-lg mb-1">Address</h3>
                    <p>123 Blossom Avenue<br />Floral District, NY 10001</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-pink/10 p-3 rounded-full shrink-0">
                    <Phone className="text-primary-pink w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-accent-green text-lg mb-1">Phone</h3>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-pink/10 p-3 rounded-full shrink-0">
                    <Mail className="text-primary-pink w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-accent-green text-lg mb-1">Email</h3>
                    <p>hello@fleurboutique.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary-pink/10 p-3 rounded-full shrink-0">
                    <Clock className="text-primary-pink w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-accent-green text-lg mb-1">Hours</h3>
                    <p>Monday - Friday: 9am - 6pm<br />Saturday: 10am - 4pm<br />Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-neutral-beige/50 rounded-2xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop"
                alt="Map Location"
                className="w-full h-full object-cover opacity-60 grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg text-accent-green font-medium flex items-center space-x-2">
                  <MapPin size={18} className="text-primary-pink" />
                  <span>View on Google Maps</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-neutral-beige/50">
            <h2 className="text-3xl font-serif text-accent-green mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-text-dark/70 mb-2">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full bg-soft-cream/50 border border-neutral-beige/50 rounded-lg px-4 py-3 text-text-dark focus:outline-none focus:border-primary-pink focus:ring-1 focus:ring-primary-pink transition-colors"
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-text-dark/70 mb-2">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full bg-soft-cream/50 border border-neutral-beige/50 rounded-lg px-4 py-3 text-text-dark focus:outline-none focus:border-primary-pink focus:ring-1 focus:ring-primary-pink transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-dark/70 mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-soft-cream/50 border border-neutral-beige/50 rounded-lg px-4 py-3 text-text-dark focus:outline-none focus:border-primary-pink focus:ring-1 focus:ring-primary-pink transition-colors"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-text-dark/70 mb-2">Subject</label>
                <select
                  id="subject"
                  className="w-full bg-soft-cream/50 border border-neutral-beige/50 rounded-lg px-4 py-3 text-text-dark focus:outline-none focus:border-primary-pink focus:ring-1 focus:ring-primary-pink transition-colors appearance-none"
                >
                  <option>General Inquiry</option>
                  <option>Wedding Flowers</option>
                  <option>Event Styling</option>
                  <option>Order Support</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-dark/70 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full bg-soft-cream/50 border border-neutral-beige/50 rounded-lg px-4 py-3 text-text-dark focus:outline-none focus:border-primary-pink focus:ring-1 focus:ring-primary-pink transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-primary-pink text-white font-medium py-4 rounded-lg hover:bg-accent-green transition-colors duration-300 flex items-center justify-center group"
              >
                Send Message
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
