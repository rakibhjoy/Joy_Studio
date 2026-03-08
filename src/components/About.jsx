import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const STATS = [
  { value: 200, suffix: '+', label: 'Projects Completed' },
  { value: 150, suffix: '+', label: 'Happy Clients' },
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 12, suffix: '', label: 'Industry Awards' },
];

const useCounter = (target, duration = 2000, inView) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, inView]);
  return count;
};

const StatItem = ({ value, suffix, label, inView }) => {
  const { isDark } = useTheme();
  const count = useCounter(value, 2000, inView);
  return (
    <div className="text-center lg:text-left">
      <p className="accent-text font-bold text-3xl xl:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
        {count}{suffix}
      </p>
      <p className={`text-sm mt-1 ${isDark ? 'text-[#A8C4D8]/65' : 'text-slate-500'}`}>{label}</p>
    </div>
  );
};

const About = () => {
  const { isDark } = useTheme();
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative overflow-hidden">
      {/* BG glow */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3D5A73 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">

          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="flex-1 w-full relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?w=700&q=80"
                alt="Interior Studio"
                className="w-full h-64 sm:h-80 lg:h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Floating glass badge — positioned inside image to prevent overflow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute bottom-4 right-4 glass-card p-5 shadow-xl"
            >
              <p className="accent-text text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>15+</p>
              <p className={`text-xs mt-1 ${isDark ? 'text-[#A8C4D8]/65' : 'text-slate-500'}`}>Years of Excellence</p>
            </motion.div>

            {/* Accent side bar */}
            <div className="absolute -left-3 top-1/4 w-1.5 h-28 bg-gradient-to-b from-[#3D5A73] to-[#A8C4D8] rounded-full hidden lg:block" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="flex-1 w-full"
          >
            <p className="text-[#6C8EAD] text-xs tracking-[0.3em] uppercase font-semibold mb-4">About Us</p>
            <h2
              className={`text-4xl md:text-5xl font-bold mb-6 leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              A Studio Built on{' '}
              <span className="accent-text italic">Passion</span>{' '}
              &amp; Craft
            </h2>

            <p className={`text-base leading-relaxed mb-5 ${isDark ? 'text-[#A8C4D8]/75' : 'text-slate-600'}`}>
              JoyStudio was founded with a singular vision: to create spaces that transcend
              functionality and become works of art. Our team of award-winning designers and
              architects brings decades of combined expertise to every project.
            </p>
            <p className={`text-base leading-relaxed mb-10 ${isDark ? 'text-[#A8C4D8]/75' : 'text-slate-600'}`}>
              We believe that great design is not just about aesthetics — it is about crafting
              experiences that resonate emotionally, tell stories, and elevate daily life.
              From initial concept to final reveal, we are with you every step of the way.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8 mb-10">
              {STATS.map((stat) => (
                <StatItem key={stat.label} {...stat} inView={inView} />
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-[#3D5A73] to-[#6C8EAD] hover:shadow-xl hover:shadow-[#3D5A73]/30 transition-all duration-300 hover:scale-105"
            >
              Work With Us
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
