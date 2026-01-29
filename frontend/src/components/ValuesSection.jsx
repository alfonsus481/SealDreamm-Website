import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Award, Handshake, BarChart3 } from 'lucide-react';
import { companyValues } from '../data/mock';

const iconMap = {
  brain: Brain,
  award: Award,
  handshake: Handshake,
  chart: BarChart3,
};

const ValuesSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section id="values" className="py-24 lg:py-32 bg-white">
      <div className="max-w-8xl mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="service-button bg-mid-orange text-black mb-6 inline-block">
            Nilai Perusahaan
          </span>
          <h2 className="section-heading text-black mb-4">
            Prinsip yang Mendasari Kerja Kami
          </h2>
          <p className="body-large text-dark-grey max-w-2xl mx-auto">
            Empat nilai utama yang menjadi fondasi setiap proyek dan kolaborasi kami.
          </p>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {companyValues.map((value, index) => {
            const IconComponent = iconMap[value.icon];
            const bgColors = ['bg-mid-purple', 'bg-mid-pink', 'bg-light-blue', 'bg-mid-yellow'];
            return (
              <motion.div
                key={value.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`project-card ${bgColors[index]} p-6 rounded-lg text-center cursor-pointer group`}
              >
                <div className="w-16 h-16 rounded-full bg-black/10 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                  {IconComponent && <IconComponent size={32} className="text-black" />}
                </div>
                <h3 className="card-heading text-black mb-2 text-lg">
                  {value.title}
                </h3>
                <p className="body-small text-black/70">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ValuesSection;
