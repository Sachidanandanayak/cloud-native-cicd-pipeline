import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import GlassCard from '../components/ui/GlassCard';
import { useTheme } from '../hooks/ThemeContext';

const Logs = () => {
  const terminalRef = useRef(null);
  const termInstance = useRef(null);
  const fitAddon = useRef(null);
  const { accentColor } = useTheme();

  useEffect(() => {
    if (!terminalRef.current) return;

    // Initialize xterm
    const term = new Terminal({
      theme: {
        background: '#0F172A', // Match --bg-darker
        foreground: '#CBD5E1', // Match --text-secondary
        cursor: accentColor,
        selectionBackground: 'rgba(255, 255, 255, 0.1)',
        black: '#0F172A',
        red: '#EF4444',
        green: '#10B981',
        yellow: '#F59E0B',
        blue: '#3B82F6',
        magenta: '#8B5CF6',
        cyan: '#06B6D4',
        white: '#FFFFFF',
      },
      fontFamily: '"Fira Code", "Courier New", monospace',
      fontSize: 14,
      cursorBlink: true,
      disableStdin: false,
    });

    const fit = new FitAddon();
    term.loadAddon(fit);
    
    term.open(terminalRef.current);
    fit.fit();
    
    termInstance.current = term;
    fitAddon.current = fit;

    // Handle resize
    const handleResize = () => fit.fit();
    window.addEventListener('resize', handleResize);

    // Connect to WebSocket
    const ws = new WebSocket('ws://localhost:8000/api/ws/logs');

    ws.onopen = () => {
      // Backend handles the boot sequence now
    };

    ws.onmessage = (event) => {
      term.write(event.data);
    };

    ws.onclose = () => {
      term.writeln('\r\n\x1b[31m[DISCONNECTED]\x1b[0m Connection to server lost.');
    };

    ws.onerror = (error) => {
      term.writeln('\r\n\x1b[31m[ERROR]\x1b[0m WebSocket connection failed.');
    };

    // Handle user input
    term.onData(data => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(data);
      }
    });

    return () => {
      window.removeEventListener('resize', handleResize);
      ws.close();
      term.dispose();
    };
  }, [accentColor]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)', height: '100%', minHeight: '80vh' }}>
      <h1>Interactive Real-Time Logs</h1>
      <GlassCard style={{ flex: 1, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: 'var(--spacing-md)', background: 'rgba(0,0,0,0.3)', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></div>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f59e0b' }}></div>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-green)' }}></div>
          </div>
          <span style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem', fontFamily: 'monospace' }}>bash - us-east-1-cluster-1</span>
        </div>
        
        {/* Terminal Container */}
        <div style={{ flex: 1, padding: '1rem', background: '#0F172A', overflow: 'hidden' }}>
          <div ref={terminalRef} style={{ width: '100%', height: '100%' }} />
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default Logs;
