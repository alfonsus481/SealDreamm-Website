import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, Instagram, Linkedin } from 'lucide-react';
import { companyInfo, closingStatement } from '../data/mock';
import { toast } from 'sonner';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock submission - will be replaced with actual API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success('Pesan berhasil dikirim! Kami akan menghubungi Anda segera.');
    setFormData({ name: '', email: '', company: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-midnight">
      <div className="max-w-8xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - CTA & Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="service-button bg-gold text-midnight mb-6 inline-block">
              {closingStatement.title}
            </span>
            <h2 className="section-heading text-white mb-6">
              {closingStatement.description}
            </h2>
            <p className="body-large text-slate-light mb-10">
              Siap untuk memulai perjalanan digital brand Anda? Hubungi kami sekarang dan mari diskusikan kebutuhan Anda.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-4 text-white hover:text-gold transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Mail size={20} className="text-gold" />
                </div>
                <span className="body-medium">{companyInfo.email}</span>
              </a>
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center gap-4 text-white hover:text-gold transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Phone size={20} className="text-gold" />
                </div>
                <span className="body-medium">{companyInfo.phone}</span>
              </a>
              <div className="flex items-center gap-4 text-slate-light">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <MapPin size={20} className="text-gold" />
                </div>
                <span className="body-medium">{companyInfo.address}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-slate-light body-small">Ikuti kami:</span>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold hover:text-midnight transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold hover:text-midnight transition-all"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="project-card bg-navy p-8 lg:p-10 rounded-lg border border-gold/20">
              <h3 className="card-heading text-white mb-6">Kirim Pesan</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-slate-light body-small mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-midnight border border-gold/30 text-white placeholder:text-slate focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-slate-light body-small mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-midnight border border-gold/30 text-white placeholder:text-slate focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                    placeholder="email@contoh.com"
                  />
                </div>
                <div>
                  <label className="block text-slate-light body-small mb-2">Perusahaan (Opsional)</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-midnight border border-gold/30 text-white placeholder:text-slate focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                    placeholder="Nama Perusahaan"
                  />
                </div>
                <div>
                  <label className="block text-slate-light body-small mb-2">Pesan</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-midnight border border-gold/30 text-white placeholder:text-slate focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all resize-none"
                    placeholder="Ceritakan kebutuhan Anda..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cta-button bg-gold text-midnight hover:bg-gold-light w-full large flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    'Mengirim...'
                  ) : (
                    <>
                      Kirim Pesan
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
