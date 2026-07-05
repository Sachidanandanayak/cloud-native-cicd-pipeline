import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';

const Docker = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
      <h1>Docker Containers</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-lg)' }}>
        {[1,2,3,4,5,6].map(i => (
          <GlassCard key={i}>
            <h3>container-{i}</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Image: nginx:alpine</p>
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--accent-green)' }}>Running</span>
              <span style={{ color: 'var(--text-tertiary)' }}>Uptime: {i}d 4h</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </motion.div>
  );
};

export default Docker;
