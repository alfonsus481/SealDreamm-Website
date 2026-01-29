import React from 'react';
import { motion } from 'framer-motion';
import { Store, Building2, UserCircle } from 'lucide-react';
import { targetClients } from '../data/mock';

const iconMap = {
  store: Store,
  building: Building2,
  user: UserCircle,
};

const ClientsSection = () => {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="clients" className="py-24 lg:py-32 bg-grey">
      <div className="max-w-8xl mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="service-button bg-mid-blue text-white mb-6 inline-block">
            Target Klien
          </span>
          <h2 className="section-heading text-black mb-4">
            Siapa yang Kami Layani?
          </h2>
          <p className="body-large text-dark-grey max-w-2xl mx-auto">
            Kami bekerja dengan berbagai jenis bisnis untuk membantu mereka mencapai tujuan digital mereka.
          </p>
        </motion.div>

        {/* Clients Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {targetClients.map((client, index) => {
            const IconComponent = iconMap[client.icon];
            const bgColors = ['bg-light-pink', 'bg-light-yellow', 'bg-mid-green'];
            return (
              <motion.div
                key={client.id}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`project-card ${bgColors[index]} p-8 rounded-lg text-center`}
              >
                <div className="w-20 h-20 rounded-full bg-black/10 flex items-center justify-center mx-auto mb-6">
                  {IconComponent && <IconComponent size={40} className="text-black" />}
                </div>
                <h3 className="card-heading text-black mb-3">
                  {client.title}
                </h3>
                <p className="body-medium text-black/70">
                  {client.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ClientsSection;
