import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { companyInfo } from '../data/mock';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-dark border-t border-gold/10">
      <div className="max-w-8xl mx-auto px-4 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-display text-3xl font-bold text-gold uppercase tracking-tight block mb-4"
            >
              {companyInfo.name}
            </motion.span>
            <p className="body-medium text-slate-light mb-6">
              {companyInfo.tagline}<br />
              <span className="text-gold">{companyInfo.slogan}</span>
            </p>
            <div className="flex items-center gap-3">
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
              <a
                href={`mailto:${companyInfo.email}`}
                className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold hover:text-midnight transition-all"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="card-heading text-white mb-6">Navigasi</h4>
            <ul className="space-y-3">
              {['Tentang Kami', 'Layanan', 'Target Klien', 'Nilai Kami', 'Kontak'].map((item, index) => (
                <li key={index}>
                  <a
                    href={`#${['about', 'services', 'clients', 'values', 'contact'][index]}`}
                    className="body-medium text-slate-light hover:text-gold transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="card-heading text-white mb-6">Hubungi Kami</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="body-medium text-slate-light hover:text-gold transition-colors"
                >
                  {companyInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="body-medium text-slate-light hover:text-gold transition-colors"
                >
                  {companyInfo.phone}
                </a>
              </li>
              <li>
                <span className="body-medium text-slate-light">
                  {companyInfo.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="body-small text-slate-light">
            &copy; {currentYear} {companyInfo.name}. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gold hover:text-gold-light transition-colors body-small"
          >
            Kembali ke atas
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
