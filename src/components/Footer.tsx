import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-accent-green text-soft-cream py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-3xl font-serif font-bold text-soft-cream mb-6 block">
              Fleur <span className="text-primary-pink italic font-normal">Boutique</span>
            </Link>
            <p className="text-sm font-sans text-neutral-beige/80 leading-relaxed mb-6">
              Crafting unforgettable moments with the finest, freshest blooms. Your premier luxury florist for every occasion.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-neutral-beige hover:text-primary-pink transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-neutral-beige hover:text-primary-pink transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-neutral-beige hover:text-primary-pink transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif mb-6 text-primary-pink">Quick Links</h4>
            <ul className="space-y-3 font-sans text-sm text-neutral-beige/80">
              <li><Link to="/about" className="hover:text-primary-pink transition-colors">Our Story</Link></li>
              <li><Link to="/flowers" className="hover:text-primary-pink transition-colors">Shop Flowers</Link></li>
              <li><Link to="/wedding" className="hover:text-primary-pink transition-colors">Wedding Services</Link></li>
              <li><Link to="/delivery" className="hover:text-primary-pink transition-colors">Delivery Info</Link></li>
              <li><Link to="/contact" className="hover:text-primary-pink transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif mb-6 text-primary-pink">Contact Us</h4>
            <ul className="space-y-4 font-sans text-sm text-neutral-beige/80">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary-pink shrink-0" />
                <span>123 Blossom Avenue, Floral District, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-primary-pink shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-primary-pink shrink-0" />
                <span>hello@fleurboutique.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-serif mb-6 text-primary-pink">Newsletter</h4>
            <p className="text-sm font-sans text-neutral-beige/80 mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="bg-transparent border border-neutral-beige/30 rounded-md px-4 py-2 text-sm text-soft-cream focus:outline-none focus:border-primary-pink transition-colors placeholder:text-neutral-beige/50"
              />
              <button
                type="submit"
                className="bg-primary-pink text-text-dark font-medium py-2 rounded-md hover:bg-white transition-colors text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-neutral-beige/20 mt-16 pt-8 text-center text-sm text-neutral-beige/60 font-sans">
          <p>&copy; {new Date().getFullYear()} Fleur Boutique. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
