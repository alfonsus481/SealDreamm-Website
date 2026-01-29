import React from 'react';
import { motion } from 'framer-motion';
import { Target, Camera, Share2, Video, Lightbulb } from 'lucide-react';
import clsx from 'clsx';
import { services } from '../data/mock';

const iconMap = {
  target: Target,
  camera: Camera,
  share: Share2,
  video: Video,
  lightbulb: Lightbulb,
};

const colorMap = {
  'mid-purple': 'bg-mid-purple',
  'mid-pink': 'bg-mid-pink',
  'light-blue': 'bg-light-blue',
  'mid-yellow': 'bg-mid-yellow',
  'mid-orange': 'bg-mid-orange',
};

const ServicesSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section id="services" className="py-24 lg:py-32 bg-black">
      <div className="max-w-8xl mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="service-button bg-mid-pink text-black mb-6 inline-block">
            Layanan Kami
          </span>
          <h2 className="section-heading text-light-pink mb-4">
            Solusi Lengkap untuk Brand Anda
          </h2>
          <p className="body-large text-grey max-w-2xl mx-auto">
            Kami menyediakan layanan komprehensif untuk membantu brand Anda tumbuh dan berkembang di era digital.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={clsx(
                  'project-card p-8 rounded-lg cursor-pointer group',
                  colorMap[service.color]
                )}
              >
                <div className="w-14 h-14 rounded-full bg-black/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {IconComponent && <IconComponent size={28} className="text-black" />}
                </div>
                <h3 className="card-heading text-black mb-3 group-hover:underline">
                  {service.title}
                </h3>
                <p className="body-medium text-black/70">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
