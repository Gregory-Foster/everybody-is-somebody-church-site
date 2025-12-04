import React from 'react';
import { motion } from 'framer-motion';
import { scrollToSection } from './HeroSection';

const TwoColumnSection = ({
  id,
  title,
  body,
  image,
  layout = 'image-right',
  buttons = []
}) => {
  const isImageLeft = layout === 'image-left';

  const handleScroll = (e, href) => {
    // Only intercept hash links for smooth scrolling
    if (href && href.startsWith('#')) {
      e.preventDefault();
      scrollToSection(href);
    }
  };

  return (
    <section id={id} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isImageLeft ? 'lg:grid-flow-col-dense' : ''}`}>
          <motion.div 
            initial={{ opacity: 0, x: isImageLeft ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`space-y-6 ${isImageLeft ? 'lg:col-start-2' : ''}`}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              {title}
            </h2>
            
            <div className="space-y-4">
              {Array.isArray(body) ? (
                body.map((paragraph, index) => (
                  <p key={index} className="text-lg text-gray-600 leading-relaxed">
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="text-lg text-gray-600 leading-relaxed">
                  {body}
                </p>
              )}
            </div>
            
            {buttons.length > 0 && (
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                {buttons.map((button, index) => (
                  <motion.a
                    key={index}
                    href={button.href}
                    onClick={(e) => handleScroll(e, button.href)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-colors duration-200 cursor-pointer ${
                      button.variant === 'primary'
                        ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-400'
                        : 'border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
                    }`}
                  >
                    {button.label}
                  </motion.a>
                ))}
              </div>
            )}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: isImageLeft ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`${isImageLeft ? 'lg:col-start-1' : ''}`}
          >
            <div className="relative">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TwoColumnSection;