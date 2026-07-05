import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import Badge from '../components/ui/Badge';
import { GitCommit, Clock } from 'lucide-react';

const Pipeline = () => {
  const [deployments, setDeployments] = useState([]);

  useEffect(() => {
    const fetchDeployments = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/deployments');
        if (response.ok) {
          const data = await response.json();
          setDeployments(data);
        }
      } catch (error) {
        console.error("Failed to fetch deployments", error);
      }
    };
    fetchDeployments();
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Pipeline Deployments</h1>
      </div>

      <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
        {deployments.length > 0 ? deployments.map((pipe) => (
          <GlassCard key={pipe.id} hover style={{ padding: 'var(--spacing-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GitCommit size={20} color="var(--accent-blue)" />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '1rem' }}>{pipe.name}</h4>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>Deployment #{pipe.id}</p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xl)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <Clock size={16} />
                {pipe.duration}
              </div>
              <Badge status={pipe.status === 'running' ? 'warning' : pipe.status === 'success' ? 'success' : 'error'} pulse={pipe.status === 'running'}>
                {pipe.status === 'running' ? 'Building' : pipe.status === 'success' ? 'Completed' : 'Failed'}
              </Badge>
            </div>
          </GlassCard>
        )) : (
          <div style={{ color: 'var(--text-tertiary)' }}>Fetching live deployments...</div>
        )}
      </div>
    </motion.div>
  );
};

export default Pipeline;
