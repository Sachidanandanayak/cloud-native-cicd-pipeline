import React from 'react';
import { motion } from 'framer-motion';
import styles from './GlassCard.module.css';

const GlassCard = ({ children, className = '', hover = true, delay = 0, style = {} }) => {
  return (
    <motion.div 
      className={`${styles.card} ${hover ? styles.hoverable : ''} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        type: 'spring', 
        stiffness: 100, 
        damping: 20, 
        delay 
      }}
      style={style}
    >
      <div className={styles.glow} />
      <div className={styles.content}>
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;
