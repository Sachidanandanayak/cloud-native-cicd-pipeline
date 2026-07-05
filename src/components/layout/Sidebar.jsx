import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  GitMerge, 
  Box, 
  Server, 
  Activity, 
  Terminal, 
  Settings,
  CloudLightning
} from 'lucide-react';
import styles from './MainLayout.module.css';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/pipeline', label: 'Pipelines', icon: GitMerge },
  { path: '/docker', label: 'Containers', icon: Box },
  { path: '/kubernetes', label: 'Clusters', icon: Server },
  { path: '/monitoring', label: 'Monitoring', icon: Activity },
  { path: '/logs', label: 'Logs', icon: Terminal },
];

const Sidebar = () => {
  return (
    <motion.aside 
      className={styles.sidebar}
      initial={{ x: -260 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className={styles.logo}>
        <CloudLightning className={styles.logoIcon} size={28} />
        <span>Deploy<span style={{ color: 'var(--accent-blue)' }}>Ops</span></span>
      </div>
      
      <nav className={styles.navLinks}>
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => 
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
          >
            <item.icon className={styles.navIcon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '0 var(--spacing-md)' }}>
        <div style={{ height: '1px', background: 'var(--glass-border)', margin: 'var(--spacing-md) 0' }}></div>
        <NavLink 
          to="/settings"
          className={({ isActive }) => 
            `${styles.navItem} ${isActive ? styles.active : ''}`
          }
        >
          <Settings className={styles.navIcon} />
          <span>Settings</span>
        </NavLink>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
