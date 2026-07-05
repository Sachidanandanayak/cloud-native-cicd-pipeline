import React from 'react';
import { motion } from 'framer-motion';
import styles from './Button.module.css';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon: Icon,
  className = '',
  onClick,
  ...props 
}) => {
  return (
    <motion.button
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      {...props}
    >
      {Icon && <Icon className={styles.icon} size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} />}
      <span className={styles.text}>{children}</span>
      <div className={styles.ripple}></div>
    </motion.button>
  );
};

export default Button;
