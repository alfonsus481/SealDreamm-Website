import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye } from 'lucide-react';
import { aboutUs, vision, missions } from '../data/mock';

const AboutSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-24 lg:py-32 bg-off-white">
      <div className="max-w-8xl mx-auto px-4 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24"
        >
          {/* About Us */}
          <motion.div variants={itemVariants}>
            <span className="service-button bg-gold text-midnight mb-6 inline-block">
              Tentang Kami
            </span>
            <h2 className="section-heading text-charcoal mb-6">
              Creative Agency yang Memahami Brand Anda
            </h2>
            <p className="body-large text-charcoal-light leading-relaxed">
              {aboutUs.description}
            </p>
          </motion.div>

          {/* Vision & Mission */}
          <div className="space-y-8">
            {/* Vision Card */}
            <motion.div
              variants={itemVariants}
              className="project-card bg-midnight p-8 rounded-lg"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <Eye size={24} className="text-gold" />
                </div>
                <div>
                  <h3 className="card-heading text-white mb-3">{vision.title}</h3>
                  <p className="body-medium text-slate-light">{vision.description}</p>
                </div>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              variants={itemVariants}
              className="project-card bg-navy p-8 rounded-lg"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <Target size={24} className="text-gold" />
                </div>
                <div>
                  <h3 className="card-heading text-white mb-4">Misi</h3>
                  <ul className="space-y-3">
                    {missions.map((mission, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-gold text-midnight text-sm flex items-center justify-center flex-shrink-0 mt-0.5 font-semibold">
                          {index + 1}
                        </span>
                        <span className="body-medium text-slate-light">{mission}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
