import { motion } from 'framer-motion';
import { FiArrowRight, FiMapPin } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const PROJECTS = [
  {
    id: 1,
    title: 'The Obsidian Penthouse',
    location: 'New York, USA',
    category: 'Residential',
    desc: 'A stunning 3,000 sq ft penthouse redesigned with floor-to-ceiling glass walls, monochrome palette, and bespoke handcrafted furniture pieces.',
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80',
    year: '2025',
  },
  {
    id: 2,
    title: 'Verdant Office Hub',
    location: 'London, UK',
    category: 'Commercial',
    desc: 'Biophilic office design integrating living walls, natural materials, and wellness-focused zones to boost productivity and well-being.',
    src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=80',
    year: '2024',
  },
  {
    id: 3,
    title: 'Casa Serena Villa',
    location: 'Amalfi Coast, Italy',
    category: 'Residential',
    desc: 'Mediterranean luxury villa redesign blending traditional Italian craftsmanship with contemporary minimalism and breathtaking coastal views.',
    src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=80',
    year: '2024',
  },
];

const Projects = () => {
  const { isDark } = useTheme();

  return (
    <section id="projects" className="relative overflow-hidden">
      {/* BG Glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3D5A73 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-[#6C8EAD] text-xs tracking-[0.3em] uppercase font-semibold mb-4">Case Studies</p>
          <h2
            className={`text-4xl md:text-5xl font-bold mb-5 ${isDark ? 'text-white' : 'text-slate-900'}`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Featured <span className="accent-text italic">Projects</span>
          </h2>
          <p className={`max-w-xl mx-auto text-sm leading-relaxed ${isDark ? 'text-[#A8C4D8]/70' : 'text-slate-500'}`}>
            Award-winning projects that redefine luxury living and working environments.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="flex flex-col gap-14 lg:gap-20">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-14 items-center`}
            >
              {/* Image */}
              <div className="flex-1 w-full relative group rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={project.src}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-60 sm:h-72 lg:h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-4 left-4 glass px-4 py-1.5 rounded-full">
                  <span className="text-white/80 text-xs font-medium">{project.year}</span>
                </div>
                <div className="absolute top-4 right-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#3D5A73] to-[#6C8EAD]">
                  <span className="text-white text-xs font-semibold">{project.category}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 w-full">
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 1 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <FiMapPin size={14} className="text-[#6C8EAD] shrink-0" />
                    <span className={`text-sm ${isDark ? 'text-[#A8C4D8]/65' : 'text-slate-500'}`}>{project.location}</span>
                  </div>
                  <h3
                    className={`text-2xl lg:text-3xl xl:text-4xl font-bold mb-5 leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {project.title}
                  </h3>
                  <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-[#A8C4D8]/70' : 'text-slate-600'}`}>
                    {project.desc}
                  </p>

                  <div className="w-14 h-px bg-gradient-to-r from-[#3D5A73] to-[#A8C4D8] mb-8" />

                  <button className={`group flex items-center gap-3 px-6 py-3.5 rounded-full glass hover:bg-[#3D5A73]/10 border border-[#3D5A73]/35 hover:border-[#6C8EAD]/60 text-sm font-semibold transition-all duration-300 ${isDark ? 'text-[#A8C4D8]' : 'text-[#3D5A73]'}`}>
                    View Case Study
                    <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
