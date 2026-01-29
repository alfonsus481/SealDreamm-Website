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

  // Alternating card styles for visual variety
  const cardStyles = [
    'bg-midnight text-white',
    'bg-gold text-midnight',
    'bg-navy text-white',
    'bg-charcoal text-white',
    'bg-midnight-light text-white',
  ];

  return (
    <section id="services" className="py-24 lg:py-32 bg-midnight">
      <div className="max-w-8xl mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="service-button bg-gold text-midnight mb-6 inline-block">
            Layanan Kami
          </span>
          <h2 className="section-heading text-white mb-4">
            Solusi Lengkap untuk Brand Anda
          </h2>
          <p className="body-large text-slate-light max-w-2xl mx-auto">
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
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            const isGoldCard = index === 1;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={clsx(
                  'project-card p-8 rounded-lg cursor-pointer group border',
                  cardStyles[index],
                  isGoldCard ? 'border-gold-dark' : 'border-gold/20'
                )}
              >
                <div className={clsx(
                  'w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300',
                  isGoldCard ? 'bg-midnight/20' : 'bg-gold/20'
                )}>
                  {IconComponent && (
                    <IconComponent 
                      size={28} 
                      className={isGoldCard ? 'text-midnight' : 'text-gold'} 
                    />
                  )}
                </div>
                <h3 className={clsx(
                  'card-heading mb-3 group-hover:underline',
                  isGoldCard ? 'text-midnight' : 'text-white'
                )}>
                  {service.title}
                </h3>
                <p className={clsx(
                  'body-medium',
                  isGoldCard ? 'text-midnight/70' : 'text-slate-light'
                )}>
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
