import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Landing = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="shimmer-text" style={{ fontSize: '4rem', marginBottom: '1.5rem', fontWeight: 800 }}>
          Next-Gen Cloud CI/CD
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
          Automate your deployments with intelligent pipelines, real-time monitoring, and enterprise-grade security.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/register">
            <Button size="lg" variant="primary">Get Started</Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="secondary">Login</Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Landing;
