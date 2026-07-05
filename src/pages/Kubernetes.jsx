import React, { useRef, useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Line, Text, Float } from '@react-three/drei';
import GlassCard from '../components/ui/GlassCard';
import { useTheme } from '../hooks/ThemeContext';

const Node = ({ position, label, color, podCount }) => {
  const nodeRef = useRef();
  
  // Orbiting pods calculation
  const pods = useMemo(() => {
    return Array.from({ length: podCount }).map((_, i) => {
      const angle = (i / podCount) * Math.PI * 2;
      const radius = 2.5;
      return {
        id: i,
        position: [Math.cos(angle) * radius, Math.sin(angle) * radius, 0],
        speed: 0.5 + Math.random() * 0.5
      };
    });
  }, [podCount]);

  useFrame((state) => {
    if (nodeRef.current) {
      nodeRef.current.rotation.y += 0.005;
      nodeRef.current.rotation.z += 0.002;
    }
  });

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <group ref={nodeRef}>
          {/* Main Node Box */}
          <Box args={[1.5, 1.5, 1.5]}>
            <meshStandardMaterial color={color} wireframe />
          </Box>
          <Box args={[1.4, 1.4, 1.4]}>
            <meshStandardMaterial color={color} transparent opacity={0.3} />
          </Box>
          
          {/* Orbiting Pods */}
          {pods.map((pod) => (
            <group key={pod.id} position={pod.position}>
              <Sphere args={[0.2, 16, 16]}>
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
              </Sphere>
            </group>
          ))}
        </group>
      </Float>
      <Text position={[0, -2.5, 0]} fontSize={0.5} color="white" anchorX="center" anchorY="middle">
        {label}
      </Text>
    </group>
  );
};

const Kubernetes3D = () => {
  const { accentColor } = useTheme();
  
  return (
    <div style={{ width: '100%', height: '500px', borderRadius: 'var(--radius-xl)', overflow: 'hidden', background: 'rgba(15, 23, 42, 0.4)', border: '1px solid var(--glass-border)', position: 'relative' }}>
      <Canvas camera={{ position: [0, 5, 15], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color={accentColor} />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#8B5CF6" />
        
        {/* Nodes */}
        <Node position={[-5, 0, 0]} label="us-east-1a (Worker)" color={accentColor} podCount={5} />
        <Node position={[0, 0, -3]} label="us-east-1b (Master)" color="#f59e0b" podCount={3} />
        <Node position={[5, 0, 0]} label="us-east-1c (Worker)" color="#10b981" podCount={8} />

        {/* Connections */}
        <Line points={[[-5, 0, 0], [0, 0, -3]]} color={accentColor} lineWidth={1} transparent opacity={0.3} />
        <Line points={[[0, 0, -3], [5, 0, 0]]} color={accentColor} lineWidth={1} transparent opacity={0.3} />
        <Line points={[[-5, 0, 0], [5, 0, 0]]} color={accentColor} lineWidth={1} transparent opacity={0.1} />

        <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 1.5} />
      </Canvas>
      <div style={{ position: 'absolute', top: 20, left: 20, pointerEvents: 'none' }}>
        <h3 style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Live Cluster Topology</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Interactive 3D view. Scroll to zoom, drag to rotate.</p>
      </div>
    </div>
  );
};

const Kubernetes = () => {
  const [clusters, setClusters] = useState([]);

  useEffect(() => {
    const fetchClusters = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/clusters');
        if (response.ok) {
          const data = await response.json();
          setClusters(data);
        }
      } catch (error) {
        console.error("Failed to fetch clusters", error);
      }
    };
    fetchClusters();
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Kubernetes Clusters</h1>
      </div>
      
      {/* 3D View */}
      <Kubernetes3D />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 'var(--spacing-lg)' }}>
        {clusters.length > 0 ? clusters.map(cluster => (
          <GlassCard key={cluster.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3>{cluster.name}</h3>
              <span style={{ color: cluster.status === 'Healthy' ? 'var(--accent-green)' : '#f59e0b', fontWeight: 'bold' }}>
                {cluster.status}
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', color: 'var(--text-secondary)' }}>
              <div>Nodes: <span style={{ color: 'var(--text-primary)' }}>{cluster.nodes}</span></div>
              <div>Pods: <span style={{ color: 'var(--text-primary)' }}>{cluster.pods}</span></div>
              <div>CPU: <span style={{ color: 'var(--text-primary)' }}>{cluster.cpu}%</span></div>
              <div>Memory: <span style={{ color: 'var(--text-primary)' }}>{cluster.memory}%</span></div>
            </div>
          </GlassCard>
        )) : (
          <div style={{ color: 'var(--text-tertiary)' }}>Fetching live clusters...</div>
        )}
      </div>
    </motion.div>
  );
};

export default Kubernetes;
