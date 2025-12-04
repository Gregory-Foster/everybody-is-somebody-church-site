import React from 'react';
import { motion } from 'framer-motion';
import SafeIcon from '../common/SafeIcon';
import * as FiIcons from 'react-icons/fi';

const { FiMail, FiPhone, FiMapPin } = FiIcons;

const ContactSection = ({
  id,
  title,
  subtitle,
  contactInfo,
  map,
  cta
}) => {
  return (
    <section id={id} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="space-y-6">
                <div className="flex items-center">
                  <SafeIcon icon={FiMail} className="w-6 h-6 text-yellow-500 mr-4" />
                  <div>
                    <div className="font-semibold text-gray-900">{contactInfo.emailLabel}</div>
                    <a href={`mailto:${contactInfo.email}`} className="text-yellow-600 hover:text-yellow-700">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <SafeIcon icon={FiPhone} className="w-6 h-6 text-yellow-500 mr-4" />
                  <div>
                    <div className="font-semibold text-gray-900">{contactInfo.phoneLabel}</div>
                    <a href={`tel:${contactInfo.phone}`} className="text-yellow-600 hover:text-yellow-700">
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <SafeIcon icon={FiMapPin} className="w-6 h-6 text-yellow-500 mr-4 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">{contactInfo.locationLabel}</div>
                    <div className="text-gray-600">{contactInfo.location}</div>
                  </div>
                </div>
              </div>
              
              {cta && (
                <motion.a
                  href={cta.href}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center w-full px-6 py-3 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition-colors duration-200 mt-6"
                >
                  {cta.label}
                </motion.a>
              )}
            </div>
          </motion.div>
          
          {map && map.enabled && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <iframe
                src={map.embedUrl}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={map.alt}
                className="w-full h-96"
              />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;