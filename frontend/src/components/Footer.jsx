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
    <footer className="bg-black border-t border-light-pink/10">
      <div className="max-w-8xl mx-auto px-4 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-display text-3xl font-bold text-light-pink uppercase tracking-tight block mb-4"
            >
              {companyInfo.name}
            </motion.span>
            <p className="body-medium text-grey mb-6">
              {companyInfo.tagline}<br />
              <span className="text-mid-pink">{companyInfo.slogan}</span>
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-light-pink/10 flex items-center justify-center text-light-pink hover:bg-light-pink hover:text-black transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-light-pink/10 flex items-center justify-center text-light-pink hover:bg-light-pink hover:text-black transition-all"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${companyInfo.email}`}
                className="w-10 h-10 rounded-full bg-light-pink/10 flex items-center justify-center text-light-pink hover:bg-light-pink hover:text-black transition-all"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="card-heading text-light-pink mb-6">Navigasi</h4>
            <ul className="space-y-3">
              {['Tentang Kami', 'Layanan', 'Target Klien', 'Nilai Kami', 'Kontak'].map((item, index) => (
                <li key={index}>
                  <a
                    href={`#${['about', 'services', 'clients', 'values', 'contact'][index]}`}
                    className="body-medium text-grey hover:text-light-pink transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="card-heading text-light-pink mb-6">Hubungi Kami</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="body-medium text-grey hover:text-light-pink transition-colors"
                >
                  {companyInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="body-medium text-grey hover:text-light-pink transition-colors"
                >
                  {companyInfo.phone}
                </a>
              </li>
              <li>
                <span className="body-medium text-grey">
                  {companyInfo.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-light-pink/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="body-small text-grey">
            &copy; {currentYear} {companyInfo.name}. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-light-pink hover:text-white transition-colors body-small"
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
