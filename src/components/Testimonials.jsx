import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sophia Harrington',
    role: 'Homeowner, NYC',
    review: 'JoyStudio completely transformed our penthouse into something out of an architectural magazine. Their attention to detail and ability to understand our vision was extraordinary. We could not be happier!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80',
  },
  {
    id: 2,
    name: 'James Whitfield',
    role: 'CEO, Whitfield Group',
    review: 'Our new office redesign has dramatically improved team morale and productivity. The biophilic elements and thoughtful space planning exceeded every expectation. A truly world-class studio.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  },
  {
    id: 3,
    name: 'Isabella Moretti',
    role: 'Fashion Designer, Milan',
    review: 'They captured the soul of Italian craftsmanship and gave it a modern twist. My villa now feels like a boutique hotel. The 3D visualization process made decision-making effortless and exciting.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
  {
    id: 4,
    name: 'Marcus Chen',
    role: 'Architect, Singapore',
    review: 'As an architect myself, I have high standards. JoyStudio surpassed all of them. Their material curation, lighting design, and project management were flawless from start to finish.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
];

const Testimonials = () => {
  const { isDark } = useTheme();
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  const t = TESTIMONIALS[current];

  return (
    <section id="testimonials" className="relative overflow-hidden">
      {/* BG */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #3D5A73 0%, transparent 50%), radial-gradient(circle at 80% 50%, #3D5A73 0%, transparent 50%)' }}
      />

      <div className="max-w-4xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-[#6C8EAD] text-xs tracking-[0.3em] uppercase font-semibold mb-4">Client Stories</p>
          <h2
            className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Our <span className="accent-text italic">Clients Say</span>
          </h2>
        </motion.div>

        {/* Main Testimonial */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="glass-card p-8 md:p-12 text-center"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FiStar key={i} className={`${isDark ? 'text-[#A8C4D8] fill-[#A8C4D8]' : 'text-[#6C8EAD] fill-[#6C8EAD]'}`} size={18} />
                ))}
              </div>

              {/* Quote */}
              <p
                className={`text-base md:text-lg leading-relaxed mb-8 italic max-w-2xl mx-auto ${isDark ? 'text-white/85' : 'text-slate-700'}`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                "{t.review}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-13 h-13 rounded-full object-cover border-2 border-[#6C8EAD]/50"
                  style={{ width: '52px', height: '52px' }}
                />
                <div className="text-left">
                  <p className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{t.name}</p>
                  <p className={`text-sm ${isDark ? 'text-[#A8C4D8]/60' : 'text-slate-500'}`}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className={`w-11 h-11 rounded-full glass flex items-center justify-center transition-all duration-200 ${isDark ? 'text-white/70 hover:text-white hover:bg-white/10' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              <FiChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-6 h-2 bg-[#6C8EAD]'
                      : `w-2 h-2 ${isDark ? 'bg-white/25 hover:bg-white/50' : 'bg-slate-300 hover:bg-slate-400'}`
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className={`w-11 h-11 rounded-full glass flex items-center justify-center transition-all duration-200 ${isDark ? 'text-white/70 hover:text-white hover:bg-white/10' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="flex justify-center gap-3 mt-8 flex-wrap">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full overflow-hidden shrink-0 ${
                i === current
                  ? 'ring-2 ring-[#6C8EAD] ring-offset-2 ring-offset-transparent scale-110'
                  : 'opacity-50 hover:opacity-80'
              }`}
            >
              <img src={item.avatar} alt={item.name} className="w-11 h-11 object-cover" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
