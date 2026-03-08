import { motion } from 'framer-motion';
import { FiArrowRight, FiCalendar } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const Hero = () => {
  const { isDark } = useTheme();

  const handleScroll = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingTop: 0, paddingBottom: 0 }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80)',
        }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0C1117]/95 via-[#0C1117]/70 to-[#0C1117]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C1117]/85 via-transparent to-transparent" />

      {/* Teal glow top-right */}
      <div
        className="absolute top-0 right-0 w-[560px] h-[560px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(158,207,201,0.08) 0%, transparent 70%)' }}
      />
      {/* Blue glow bottom-left */}
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(61,90,115,0.18) 0%, transparent 70%)' }}
      />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-center gap-10 xl:gap-20">

        {/* Left — headline */}
        <div className="flex-1 max-w-2xl pt-28 pb-16 lg:pt-0 lg:pb-0 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            {/* Badge */}
            <motion.span
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-[#A8C4D8] text-[0.72rem] font-semibold tracking-[0.22em] uppercase mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#9ECFC9] animate-pulse" />
              Premium Interior Studio &middot; Est. 2010
            </motion.span>

            <h1
              className="text-5xl sm:text-6xl xl:text-[4.8rem] font-bold text-white leading-[1.08] mb-6 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Designing{' '}
              <span className="accent-text italic">Beautiful</span>
              <br />
              Spaces
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="text-[#A8C4D8]/80 text-base lg:text-lg leading-relaxed mb-10 max-w-[480px] mx-auto lg:mx-0"
            >
              Modern interior solutions for homes and businesses. We transform
              ordinary spaces into extraordinary experiences that endure.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => handleScroll('#projects')}
                className="group flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-white text-sm bg-gradient-to-r from-[#3D5A73] to-[#6C8EAD] hover:shadow-2xl hover:shadow-[#3D5A73]/50 transition-all duration-300 hover:scale-105 tracking-wide"
              >
                View Projects
                <FiArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button
                onClick={() => handleScroll('#contact')}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-white text-sm glass hover:bg-[#6C8EAD]/15 border border-[#6C8EAD]/40 hover:border-[#6C8EAD]/70 transition-all duration-300 hover:scale-105 tracking-wide"
              >
                <FiCalendar size={15} />
                Get Consultation
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Right — Stats Card (visible on md and up) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="glass-card p-7 w-full max-w-[260px] hidden md:block shrink-0"
        >
          <p className="text-[#A8C4D8]/50 text-[0.68rem] uppercase tracking-[0.28em] mb-5 font-medium">
            Studio Highlights
          </p>
          {[
            { value: '200+', label: 'Projects Completed' },
            { value: '150+', label: 'Happy Clients' },
            { value: '15 yrs', label: 'Experience' },
            { value: '12', label: 'Industry Awards' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between py-3.5 border-b border-[#6C8EAD]/12 last:border-0"
            >
              <span className="text-[#A8C4D8]/65 text-sm">{stat.label}</span>
              <span
                className="accent-text font-bold text-xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {stat.value}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[#A8C4D8]/40 text-[0.68rem] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-[#6C8EAD] to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
