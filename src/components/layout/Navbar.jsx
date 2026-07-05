import React, { useContext } from 'react';
import { Search, Bell, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '../../hooks/ToastContext';
import { useAuth } from '../../hooks/AuthContext';
import { useNavigate } from 'react-router-dom';
import styles from './MainLayout.module.css';

const Navbar = () => {
  const { addToast } = useToast();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.header 
      className={styles.navbar}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.1 }}
    >
      <div className={styles.searchBar}>
        <Search className={styles.searchIcon} />
        <input 
          type="text" 
          placeholder="Search resources, clusters, deployments..." 
          className={styles.searchInput}
        />
      </div>

      <div className={styles.navActions}>
        <button className={styles.iconBtn} onClick={() => addToast('You have 3 unread alerts.', 'warning')}>
          <Bell size={20} />
          <span className={styles.badge}>3</span>
        </button>
        <button className={styles.profileBtn}>
          <div className={styles.avatar}>A</div>
          <span className={styles.profileName}>Admin</span>
        </button>
        <button className={styles.iconBtn} onClick={handleLogout} title="Logout">
          <LogOut size={20} />
        </button>
      </div>
    </motion.header>
  );
};

export default Navbar;
