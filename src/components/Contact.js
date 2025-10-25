import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFileDownload, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  const socialLinks = [
    { icon: FaGithub, url: portfolioData.socialLinks.github, label: 'GitHub', color: 'hover:text-gray-900' },
    { icon: FaLinkedin, url: portfolioData.socialLinks.linkedin, label: 'LinkedIn', color: 'hover:text-blue-600' },
    { icon: FaFileDownload, url: '/Keerthika_resume.pdf', label: 'Download Resume', color: 'hover:text-green-600', download: true },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.a
              href={`mailto:${portfolioData.email}`}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass dark:bg-gray-800/50 rounded-xl p-6 text-center shadow-lg hover:shadow-2xl transition-all group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaEnvelope size={28} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Email</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm break-all">{portfolioData.email}</p>
            </motion.a>

            <motion.a
              href={`tel:${portfolioData.phone}`}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass dark:bg-gray-800/50 rounded-xl p-6 text-center shadow-lg hover:shadow-2xl transition-all group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaPhone size={28} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Phone</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">{portfolioData.phone}</p>
            </motion.a>

            <motion.div
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass dark:bg-gray-800/50 rounded-xl p-6 text-center shadow-lg hover:shadow-2xl transition-all group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FaMapMarkerAlt size={28} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Location</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm">{portfolioData.location}</p>
            </motion.div>
          </div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="glass dark:bg-gray-800/50 rounded-xl p-8 shadow-lg text-center"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Connect With Me</h3>
            <div className="flex justify-center gap-6">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={social.download ? 'Keerthika_Resume.pdf' : undefined}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-14 h-14 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 ${social.color} shadow-md hover:shadow-lg transition-all border-2 border-gray-200 dark:border-gray-600`}
                  aria-label={social.label}
                >
                  <social.icon size={28} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12"
          >
            <motion.a
              href={`mailto:${portfolioData.email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-gradient-to-r from-primary via-secondary to-accent text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              Send Me an Email
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
