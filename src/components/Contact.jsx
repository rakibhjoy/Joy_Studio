import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle,
} from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const CONTACT_INFO = [
  {
    Icon: FiMapPin,
    label: 'Studio Address',
    value: '142 Design Avenue, Manhattan\nNew York, NY 10001, USA',
  },
  {
    Icon: FiPhone,
    label: 'Phone',
    value: '+1 (212) 555-0194\n+1 (212) 555-0185',
  },
  {
    Icon: FiMail,
    label: 'Email',
    value: 'hello@joystudio.com\nprojects@joystudio.com',
  },
];

const Contact = () => {
  const { isDark } = useTheme();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  const inputBase = `w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-300 glass`;
  const inputDark = `text-white placeholder-white/30 focus:ring-1 focus:ring-[#6C8EAD]/50 focus:bg-white/8`;
  const inputLight = `text-slate-900 placeholder-slate-400 focus:ring-1 focus:ring-[#3D5A73]/40 focus:bg-black/3`;
  const inputClass = `${inputBase} ${isDark ? inputDark : inputLight}`;

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* BG glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-3xl opacity-[0.07] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(108,142,173,0.6) 0%, transparent 70%)' }}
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
          <p className="text-[#6C8EAD] text-xs tracking-[0.3em] uppercase font-semibold mb-4">Let's Talk</p>
          <h2
            className={`text-4xl md:text-5xl font-bold mb-5 ${isDark ? 'text-white' : 'text-slate-900'}`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Start Your <span className="accent-text italic">Project</span>
          </h2>
          <p className={`max-w-xl mx-auto text-sm leading-relaxed ${isDark ? 'text-[#A8C4D8]/70' : 'text-slate-500'}`}>
            Ready to transform your space? Let's have a conversation about your vision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {CONTACT_INFO.map(({ Icon, label, value }) => (
              <div key={label} className="glass-card p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3D5A73] to-[#6C8EAD] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={17} className="text-white" />
                </div>
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-[#A8C4D8]/55' : 'text-slate-400'}`}>{label}</p>
                  {value.split('\n').map((line, i) => (
                    <p key={i} className={`text-sm ${isDark ? 'text-white/80' : 'text-slate-700'}`}>{line}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Map embed */}
            <div className="glass-card overflow-hidden h-44 sm:h-52 lg:h-44">
              <iframe
                title="Studio Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878459418!3d40.74076534379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sFlatiron%20Building!5e0!3m2!1sen!2sus!4v1614010714896!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(70%) contrast(1.1) brightness(0.9)' }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-7 md:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                >
                  <FiCheckCircle size={52} className="text-[#9ECFC9]" />
                  <h3
                    className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Message Sent!
                  </h3>
                  <p className={`text-sm max-w-xs ${isDark ? 'text-[#A8C4D8]/70' : 'text-slate-500'}`}>
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <h3
                    className={`text-xl font-semibold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Send Us a Message
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`text-xs font-medium mb-2 block ${isDark ? 'text-[#A8C4D8]/60' : 'text-slate-500'}`}>Full Name</label>
                      <input
                        name="name" type="text" required placeholder="John Smith"
                        value={form.name} onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={`text-xs font-medium mb-2 block ${isDark ? 'text-[#A8C4D8]/60' : 'text-slate-500'}`}>Email Address</label>
                      <input
                        name="email" type="email" required placeholder="john@email.com"
                        value={form.email} onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`text-xs font-medium mb-2 block ${isDark ? 'text-[#A8C4D8]/60' : 'text-slate-500'}`}>Phone Number</label>
                    <input
                      name="phone" type="tel" placeholder="+1 (555) 000-0000"
                      value={form.phone} onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={`text-xs font-medium mb-2 block ${isDark ? 'text-[#A8C4D8]/60' : 'text-slate-500'}`}>Your Message</label>
                    <textarea
                      name="message" required rows={5}
                      placeholder="Tell us about your project, budget, timeline..."
                      value={form.message} onChange={handleChange}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-[#3D5A73] to-[#6C8EAD] hover:shadow-xl hover:shadow-[#3D5A73]/30 transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <FiSend size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
