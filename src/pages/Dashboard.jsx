import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import Badge from '../components/ui/Badge';
import { Activity, Server, Database, CloudRain, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
};

const Dashboard = () => {
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/metrics');
        if (response.ok) {
          const data = await response.json();
          // Format data for Recharts (reverse to get chronological order)
          const formatted = data.map(m => ({
            name: new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            value: m.network_traffic
          })).reverse();
          setMetrics(formatted);
        }
      } catch (error) {
        console.error("Failed to fetch metrics", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 5000); // Poll every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}
    >
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <motion.h1 variants={itemVariants} style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>
            System Overview
          </motion.h1>
          <motion.p variants={itemVariants} style={{ color: 'var(--text-secondary)' }}>
            Real-time metrics and deployment status across all clusters.
          </motion.p>
        </div>
        <motion.div variants={itemVariants}>
          <Badge status="success" pulse>All Systems Operational</Badge>
        </motion.div>
      </header>

      <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--spacing-lg)' }}>
        <GlassCard delay={0.1}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
            <div style={{ padding: '12px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', color: 'var(--accent-blue)' }}>
              <Activity size={24} />
            </div>
            <div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Deployments</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>1,248</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', color: 'var(--accent-green)', fontSize: '0.85rem' }}>
            <ArrowUpRight size={16} /> <span>12% from last week</span>
          </div>
        </GlassCard>
        
        <GlassCard delay={0.2}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
            <div style={{ padding: '12px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', color: 'var(--accent-green)' }}>
              <Server size={24} />
            </div>
            <div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Active Nodes</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>42 / 45</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', color: 'var(--accent-green)', fontSize: '0.85rem' }}>
            <span>99.99% Uptime</span>
          </div>
        </GlassCard>

        <GlassCard delay={0.3}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
            <div style={{ padding: '12px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '12px', color: 'var(--accent-purple)' }}>
              <CloudRain size={24} />
            </div>
            <div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Cloud Cost</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>$4,290</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', color: '#ef4444', fontSize: '0.85rem' }}>
            <ArrowUpRight size={16} /> <span>+2.4% projected</span>
          </div>
        </GlassCard>

        <GlassCard delay={0.4}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
            <div style={{ padding: '12px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '12px', color: '#f59e0b' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Security Score</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>98/100</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            <span>0 Critical Vulnerabilities</span>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--spacing-lg)' }}>
        <GlassCard style={{ minHeight: '400px' }}>
          <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Live Network Traffic</h3>
          <div style={{ width: '100%', height: '300px' }}>
            {loading ? (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Activity size={32} className="animate-pulse" style={{ color: 'var(--accent-blue)' }} />
              </div>
            ) : metrics.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-tertiary)" tick={{ fill: 'var(--text-tertiary)' }} />
                  <YAxis stroke="var(--text-tertiary)" tick={{ fill: 'var(--text-tertiary)' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: 'var(--accent-blue)' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="var(--accent-blue)" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-tertiary)' }}>
                Waiting for metrics data...
              </div>
            )}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Recent Deployments</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
            {[1,2,3,4].map((i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', padding: 'var(--spacing-md)', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: i === 1 ? '#f59e0b' : 'var(--accent-green)', boxShadow: i === 1 ? '0 0 10px #f59e0b' : '0 0 10px var(--accent-green)' }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>api-service-v{i}.0.{i*2}</div>
                  <div style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>{i * 10} minutes ago</div>
                </div>
                <Badge status={i === 1 ? 'warning' : 'success'}>{i === 1 ? 'Building' : 'Success'}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
