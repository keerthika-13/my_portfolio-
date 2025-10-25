import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendar } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const Education = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My <span className="gradient-text">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-secondary to-accent"></div>

          <div className="space-y-12">
            {portfolioData.education.map((edu, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="flex-1"></div>
                
                {/* Timeline dot */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="hidden md:flex w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full items-center justify-center text-white shadow-lg z-10"
                >
                  <FaGraduationCap size={28} />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex-1 glass dark:bg-gray-800/50 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all"
                >
                  <div className="flex items-center gap-2 text-secondary mb-2">
                    <FaCalendar />
                    <span className="font-semibold">{edu.year}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{edu.degree}</h3>
                  <p className="text-gray-700 dark:text-gray-300 font-medium mb-2">{edu.institution}</p>
                  {edu.grade && (
                    <div className="inline-block px-4 py-1 bg-gradient-to-r from-accent/20 to-primary/20 text-primary font-semibold rounded-full text-sm">
                      {edu.grade}
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
