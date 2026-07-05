import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { useTheme } from '../hooks/ThemeContext';
import { useToast } from '../hooks/ToastContext';

const Settings = () => {
  const { accentColor, setAccentColor } = useTheme();
  const { addToast } = useToast();

  const themes = [
    { name: 'Neon Blue', color: '#3B82F6' },
    { name: 'Cyber Purple', color: '#8B5CF6' },
    { name: 'Hacker Green', color: '#10B981' },
    { name: 'Electric Cyan', color: '#06B6D4' },
  ];

  const handleSave = () => {
    addToast('Settings saved successfully!', 'success');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
      <h1>Settings</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--spacing-lg)' }}>
        {/* Profile Settings */}
        <GlassCard style={{ maxWidth: '600px' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Profile Information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Full Name</label>
              <input type="text" defaultValue="Admin User" style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white' }} />
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Email Address</label>
              <input type="email" defaultValue="admin@deployops.com" style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white' }} />
            </div>
            <Button variant="primary" style={{ width: 'fit-content', marginTop: '1rem' }} onClick={handleSave}>Save Changes</Button>
          </div>
        </GlassCard>

        {/* Theme Settings */}
        <GlassCard style={{ maxWidth: '600px' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Appearance & Theme</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ color: 'var(--text-secondary)' }}>Select your preferred neon accent color for the platform.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
              {themes.map((theme) => (
                <button
                  key={theme.color}
                  onClick={() => setAccentColor(theme.color)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '12px',
                    background: accentColor === theme.color ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${accentColor === theme.color ? theme.color : 'var(--glass-border)'}`,
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: accentColor === theme.color ? `0 0 15px ${theme.color}40` : 'none'
                  }}
                >
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: theme.color, boxShadow: `0 0 10px ${theme.color}` }}></div>
                  <span style={{ fontWeight: '500' }}>{theme.name}</span>
                </button>
              ))}
            </div>
            
            <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
              <p style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                💡 Tip: Try pressing <kbd style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>Ctrl + K</kbd> to open the Global Command Palette!
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
};

export default Settings;
