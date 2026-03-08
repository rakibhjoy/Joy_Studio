import { motion } from 'framer-motion';
import { FiArrowRight, FiClock } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const BLOGS = [
  {
    id: 1,
    category: 'Design Trends',
    title: 'The Rise of Japandi: Where Japan Meets Scandinavia',
    excerpt: 'Explore how the fusion of Japanese wabi-sabi philosophy and Scandinavian minimalism is reshaping modern interiors worldwide.',
    src: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80',
    date: 'Feb 28, 2026',
    readTime: '5 min read',
  },
  {
    id: 2,
    category: 'Materials',
    title: 'Sustainable Luxury: Eco-Friendly Materials in High-End Design',
    excerpt: 'Discover how leading designers are incorporating reclaimed wood, recycled metals, and organic textiles without compromising elegance.',
    src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    date: 'Feb 15, 2026',
    readTime: '7 min read',
  },
  {
    id: 3,
    category: 'Technology',
    title: 'Smart Home Integration: Technology That Disappears into Design',
    excerpt: 'How the best interior studios hide smart home tech behind stunning aesthetics to create seamless, beautiful living environments.',
    src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?w=600&q=80',
    date: 'Jan 30, 2026',
    readTime: '6 min read',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
};

const Blog = () => {
  const { isDark } = useTheme();

  return (
    <section id="blog" className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-[#6C8EAD] text-xs tracking-[0.3em] uppercase font-semibold mb-4">Insights &amp; Ideas</p>
            <h2
              className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Latest <span className="accent-text italic">Articles</span>
            </h2>
          </div>
          <button className={`group flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all duration-200 shrink-0 ${isDark ? 'text-[#A8C4D8]' : 'text-[#3D5A73]'}`}>
            View All Articles
            <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOGS.map((post, i) => (
            <motion.article
              key={post.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="glass-card overflow-hidden group cursor-pointer"
            >
              {/* Image */}
              <div className="overflow-hidden h-48 sm:h-52">
                <img
                  src={post.src}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${isDark ? 'bg-[#3D5A73]/20 text-[#A8C4D8]' : 'bg-[#3D5A73]/10 text-[#3D5A73]'}`}>
                    {post.category}
                  </span>
                  <div className={`flex items-center gap-1.5 text-xs ${isDark ? 'text-[#A8C4D8]/50' : 'text-slate-400'}`}>
                    <FiClock size={12} />
                    {post.readTime}
                  </div>
                </div>

                <h3
                  className={`text-base font-semibold mb-3 leading-snug group-hover:text-[#6C8EAD] transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {post.title}
                </h3>

                <p className={`text-sm leading-relaxed mb-5 line-clamp-3 ${isDark ? 'text-[#A8C4D8]/65' : 'text-slate-500'}`}>
                  {post.excerpt}
                </p>

                <div className={`flex items-center justify-between pt-4 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                  <span className={`text-xs ${isDark ? 'text-[#A8C4D8]/45' : 'text-slate-400'}`}>{post.date}</span>
                  <button className={`flex items-center gap-1.5 text-xs font-semibold group/btn hover:gap-2.5 transition-all duration-200 ${isDark ? 'text-[#A8C4D8]' : 'text-[#3D5A73]'}`}>
                    Read More
                    <FiArrowRight size={13} className="group-hover/btn:translate-x-0.5 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
