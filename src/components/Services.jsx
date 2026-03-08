import { motion } from 'framer-motion';
import {
  FiHome, FiBriefcase, FiPackage, FiLayout, FiTool, FiMonitor,
} from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const SERVICES = [
  {
    Icon: FiHome,
    title: 'Residential Interior',
    desc: 'Bespoke living spaces tailored to your lifestyle — from cozy apartments to grand villas.',
    color: 'from-[#3D5A73] to-[#6C8EAD]',
  },
  {
    Icon: FiBriefcase,
    title: 'Commercial Interior',
    desc: 'Elevate your brand with thoughtfully designed office, retail, and hospitality spaces.',
    color: 'from-[#2E7D6B] to-[#9ECFC9]',
  },
  {
    Icon: FiPackage,
    title: 'Furniture Design',
    desc: 'Custom-crafted furniture pieces that blend aesthetics and functionality seamlessly.',
    color: 'from-[#4A5568] to-[#718096]',
  },
  {
    Icon: FiLayout,
    title: 'Space Planning',
    desc: 'Intelligent layouts that maximise flow, functionality, and visual harmony.',
    color: 'from-[#2C5282] to-[#4299E1]',
  },
  {
    Icon: FiTool,
    title: 'Renovation',
    desc: 'Complete transformation of existing spaces with precision and premium finishes.',
    color: 'from-[#285E61] to-[#38B2AC]',
  },
  {
    Icon: FiMonitor,
    title: '3D Visualisation',
    desc: 'Photorealistic renders and virtual walkthroughs before a single brick is laid.',
    color: 'from-[#44337A] to-[#805AD5]',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
};

const Services = () => {
  const { isDark } = useTheme();

  return (
    <section id="services" className="relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(61,90,115,0.12) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-[#6C8EAD] text-[0.7rem] tracking-[0.3em] uppercase font-semibold mb-4">
            What We Offer
          </p>
          <h2
            className={`text-4xl md:text-5xl font-bold mb-5 ${isDark ? 'text-white' : 'text-slate-900'}`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our <span className="accent-text italic">Services</span>
          </h2>
          <p className={`max-w-xl mx-auto text-sm leading-relaxed ${isDark ? 'text-[#A8C4D8]/70' : 'text-slate-600'}`}>
            From concept to completion, we deliver end-to-end interior design solutions
            crafted with precision, passion, and purpose.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 280 }}
              className="glass-card p-6 lg:p-7 cursor-default group relative overflow-hidden"
            >
              {/* Hover tint */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[1.25rem] pointer-events-none"
                style={{ background: 'linear-gradient(135deg, rgba(108,142,173,0.07) 0%, transparent 60%)' }}
              />

              {/* Icon */}
              <div className={`relative z-10 w-11 h-11 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <service.Icon size={19} className="text-white" />
              </div>

              <h3
                className={`relative z-10 text-base font-semibold mb-3 ${isDark ? 'text-white/90' : 'text-slate-800'}`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {service.title}
              </h3>
              <p className={`relative z-10 text-sm leading-relaxed ${isDark ? 'text-[#A8C4D8]/70' : 'text-slate-500'}`}>
                {service.desc}
              </p>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 rounded-b-[1.25rem] bg-gradient-to-r ${service.color}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
