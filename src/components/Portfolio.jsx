import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMaximize2 } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const CATEGORIES = ['All', 'Living Room', 'Kitchen', 'Bedroom', 'Office'];

const PORTFOLIO = [
  { id: 1, category: 'Living Room', title: 'Scandinavian Living', src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80' },
  { id: 2, category: 'Kitchen', title: 'Modern Marble Kitchen', src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80' },
  { id: 3, category: 'Bedroom', title: 'Luxury Master Suite', src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80' },
  { id: 4, category: 'Office', title: 'Executive Workspace', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80' },
  { id: 5, category: 'Living Room', title: 'Minimalist Lounge', src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80' },
  { id: 6, category: 'Kitchen', title: 'Open-Plan Kitchen', src: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80' },
  { id: 7, category: 'Bedroom', title: 'Serene Retreat', src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80' },
  { id: 8, category: 'Office', title: 'Creative Studio', src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80' },
];

const Portfolio = () => {
  const { isDark } = useTheme();
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = active === 'All' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-[#6C8EAD] text-xs tracking-[0.3em] uppercase font-semibold mb-4">Our Work</p>
          <h2
            className={`text-4xl md:text-5xl font-bold mb-5 ${isDark ? 'text-white' : 'text-slate-900'}`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Portfolio <span className="accent-text italic">Gallery</span>
          </h2>
          <p className={`max-w-xl mx-auto text-sm leading-relaxed ${isDark ? 'text-[#A8C4D8]/70' : 'text-slate-500'}`}>
            Explore our curated collection of spaces crafted with intention and artistry.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-gradient-to-r from-[#3D5A73] to-[#6C8EAD] text-white shadow-lg shadow-[#3D5A73]/30'
                  : `glass ${isDark ? 'text-[#A8C4D8]/80 hover:text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-[#6C8EAD]/10'}`
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="masonry">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative group cursor-pointer rounded-2xl overflow-hidden"
                onClick={() => setLightbox(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <div className="flex-1">
                    <p className="text-[#A8C4D8] text-xs tracking-widest uppercase mb-1">{item.category}</p>
                    <p className="text-white font-semibold text-base" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</p>
                  </div>
                  <div className="w-9 h-9 rounded-full glass flex items-center justify-center text-white shrink-0">
                    <FiMaximize2 size={15} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative max-w-4xl w-full glass-card overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightbox.src} alt={lightbox.title} className="w-full max-h-[75vh] object-cover" />
              <div className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-[#A8C4D8] text-xs tracking-widest uppercase mb-1">{lightbox.category}</p>
                  <h3 className="text-white font-semibold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {lightbox.title}
                  </h3>
                </div>
                <button
                  onClick={() => setLightbox(null)}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/80 hover:text-white transition-colors"
                >
                  <FiX size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
