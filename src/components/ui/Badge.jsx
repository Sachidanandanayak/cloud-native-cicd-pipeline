import React from 'react';
import styles from './Badge.module.css';

const Badge = ({ children, status = 'success', pulse = false }) => {
  return (
    <span className={`${styles.badge} ${styles[status]} ${pulse ? styles.pulse : ''}`}>
      {pulse && <span className={styles.dot}></span>}
      {children}
    </span>
  );
};

export default Badge;
