import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Rocket, Terminal, Settings as SettingsIcon, Server } from 'lucide-react';
import { useToast } from '../../hooks/ToastContext';
import styles from './CommandPalette.module.css';

const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    } else {
      setSearch('');
    }
  }, [isOpen]);

  const handleAction = (action) => {
    setIsOpen(false);
    if (action.type === 'navigate') {
      navigate(action.path);
    } else if (action.type === 'action') {
      addToast(action.message, 'success');
    }
  };

  const commands = [
    { id: 1, title: 'Go to Dashboard', icon: <Server size={18} />, type: 'navigate', path: '/dashboard' },
    { id: 2, title: 'View Logs', icon: <Terminal size={18} />, type: 'navigate', path: '/logs' },
    { id: 3, title: 'Open Settings', icon: <SettingsIcon size={18} />, type: 'navigate', path: '/settings' },
    { id: 4, title: 'Trigger New Deployment', icon: <Rocket size={18} />, type: 'action', message: 'Deployment #4210 Triggered successfully!' },
  ];

  const filteredCommands = commands.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            className={styles.palette}
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className={styles.searchHeader}>
              <Search className={styles.searchIcon} size={20} />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search commands, navigate... (Esc to close)"
                className={styles.searchInput}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className={styles.results}>
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd) => (
                  <button 
                    key={cmd.id} 
                    className={styles.commandItem}
                    onClick={() => handleAction(cmd)}
                  >
                    <div className={styles.iconWrapper}>{cmd.icon}</div>
                    <span>{cmd.title}</span>
                  </button>
                ))
              ) : (
                <div className={styles.empty}>No commands found.</div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
