import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiInstagram, FiFacebook, FiTwitter, FiLinkedin, FiYoutube,
  FiArrowRight, FiMail,
} from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES = [
  'Residential Interior',
  'Commercial Interior',
  'Furniture Design',
  'Space Planning',
  'Renovation',
  '3D Visualization',
];

const SOCIAL = [
  { Icon: FiInstagram, href: '#', label: 'Instagram' },
  { Icon: FiFacebook, href: '#', label: 'Facebook' },
  { Icon: FiTwitter, href: '#', label: 'Twitter' },
  { Icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  { Icon: FiYoutube, href: '#', label: 'YouTube' },
];

const Footer = () => {
  const { isDark } = useTheme();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(''); }
  };

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden pt-16 pb-8">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6C8EAD]/50 to-transparent" />

      {/* BG */}
      <div className="absolute inset-0 glass pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3D5A73] to-[#6C8EAD] flex items-center justify-center shadow-md shadow-[#3D5A73]/40">
                <span className="text-white font-bold text-base" style={{ fontFamily: "'Playfair Display', serif" }}>J</span>
              </div>
              <span className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                <span className="accent-text">Joy</span>
                <span className={isDark ? 'text-white/90' : 'text-slate-900'}>Studio</span>
              </span>
            </div>
            <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-[#A8C4D8]/60' : 'text-slate-500'}`}>
              Award-winning interior design studio crafting extraordinary spaces for discerning clients worldwide.
            </p>
            {/* Socials */}
            <div className="flex gap-2.5 flex-wrap">
              {SOCIAL.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className={`w-9 h-9 rounded-full glass flex items-center justify-center transition-colors duration-200 ${
                    isDark ? 'text-white/60 hover:text-[#A8C4D8]' : 'text-slate-500 hover:text-[#3D5A73]'
                  }`}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`font-semibold text-xs uppercase tracking-widest mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className={`group flex items-center gap-2 text-sm transition-all duration-200 ${
                      isDark ? 'text-[#A8C4D8]/60 hover:text-[#A8C4D8]' : 'text-slate-500 hover:text-[#3D5A73]'
                    }`}
                  >
                    <FiArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className={`font-semibold text-xs uppercase tracking-widest mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {SERVICES.map((service) => (
                <li key={service}>
                  <span className={`text-sm ${isDark ? 'text-[#A8C4D8]/60' : 'text-slate-500'}`}>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className={`font-semibold text-xs uppercase tracking-widest mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Newsletter
            </h4>
            <p className={`text-sm mb-5 leading-relaxed ${isDark ? 'text-[#A8C4D8]/60' : 'text-slate-500'}`}>
              Subscribe for design inspiration and exclusive studio updates.
            </p>
            {subscribed ? (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[#9ECFC9] text-sm font-medium flex items-center gap-2"
              >
                &#10003; Thank you for subscribing!
              </motion.p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <div className="relative">
                  <FiMail size={14} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-white/30' : 'text-slate-400'}`} />
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full pl-9 pr-4 py-3 rounded-xl text-sm glass outline-none transition-all duration-300 ${
                      isDark
                        ? 'text-white placeholder-white/30 focus:ring-1 focus:ring-[#6C8EAD]/50'
                        : 'text-slate-900 placeholder-slate-400 focus:ring-1 focus:ring-[#3D5A73]/40'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-semibold text-white text-sm bg-gradient-to-r from-[#3D5A73] to-[#6C8EAD] hover:shadow-lg hover:shadow-[#3D5A73]/25 transition-all duration-300 hover:scale-[1.02]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`border-t pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
          <p className={`text-xs text-center sm:text-left ${isDark ? 'text-white/35' : 'text-slate-400'}`}>
            &copy; 2026 JoyStudio Interior Design. All rights reserved.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className={`text-xs transition-colors duration-200 ${
                  isDark ? 'text-white/35 hover:text-white/70' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
