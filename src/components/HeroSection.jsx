import React from 'react';
import { motion } from 'framer-motion';

// Exporting the scroll function so it can be used by other components if needed
export const scrollToSection = (id) => {
  // Remove # if present to ensure cleaner selection, though querySelector works with #
  // We check if the id starts with #, if not we add it for querySelector
  const selector = id.startsWith('#') ? id : `#${id}`;
  const element = document.querySelector(selector);
  
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

const HeroSection = ({
  alignment = 'center',
  backgroundStyle = 'image-overlay',
  backgroundImage,
  overlayOpacity = 0.5,
  title,
  subtitle,
  body,
  primaryCta,
  secondaryCta
}) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  };

  const handleScroll = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: backgroundStyle === 'image-overlay' ? `url(${backgroundImage})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {backgroundStyle === 'image-overlay' && (
        <div 
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity }}
        />
      )}
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className={`flex flex-col ${alignmentClasses[alignment]} max-w-4xl mx-auto`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              {title}
            </h1>
            
            {subtitle && (
              <h2 className="text-xl sm:text-2xl text-yellow-400 font-medium">
                {subtitle}
              </h2>
            )}
            
            {body && (
              <p className="text-lg sm:text-xl text-gray-200 max-w-3xl">
                {body}
              </p>
            )}
            
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              {primaryCta && (
                <motion.a
                  href={primaryCta.href}
                  onClick={(e) => handleScroll(e, primaryCta.href)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center px-8 py-3 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition-colors duration-200 cursor-pointer"
                >
                  {primaryCta.label}
                </motion.a>
              )}
              
              {secondaryCta && (
                <motion.a
                  href={secondaryCta.href}
                  onClick={(e) => handleScroll(e, secondaryCta.href)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition-colors duration-200 cursor-pointer"
                >
                  {secondaryCta.label}
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;