/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Flowers from './pages/Flowers';
import Bouquets from './pages/Bouquets';
import WeddingFlowers from './pages/WeddingFlowers';
import BirthdayFlowers from './pages/BirthdayFlowers';
import Delivery from './pages/Delivery';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="flowers" element={<Flowers />} />
          <Route path="bouquets" element={<Bouquets />} />
          <Route path="wedding" element={<WeddingFlowers />} />
          <Route path="birthday" element={<BirthdayFlowers />} />
          <Route path="delivery" element={<Delivery />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
