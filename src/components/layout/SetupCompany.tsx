import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building, ArrowRight } from 'lucide-react';

interface SetupCompanyProps {
  onSubmit: (name: string) => void;
}

const SetupCompany: React.FC<SetupCompanyProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  const isReady = name.trim().length > 0;

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-main)',
      padding: '24px',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        style={{ width: '100%', maxWidth: '480px', textAlign: 'center' }}
      >
        <div style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: '64px', height: '64px', borderRadius: '16px',
          background: 'linear-gradient(135deg, #A855F7 0%, #06B6D4 100%)',
          marginBottom: '24px',
        }}>
          <Building size={32} color="white" />
        </div>

        <h2 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '12px', color: '#ffffff' }}>
          Name Your{' '}
          <span style={{
            background: 'linear-gradient(135deg, #A855F7 0%, #06B6D4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Organization
          </span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '15px' }}>
          This will personalize your GhostSpend intelligence vault
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Acme Corporation"
            autoFocus
            style={{
              width: '100%',
              padding: '16px 20px',
              background: 'rgba(22, 22, 29, 0.7)',
              border: '1px solid rgba(168, 85, 247, 0.2)',
              borderRadius: '12px',
              color: '#ffffff',
              fontSize: '16px',
              outline: 'none',
              marginBottom: '20px',
              backdropFilter: 'blur(20px)',
              transition: 'border-color 0.2s',
            }}
            onFocus={e => (e.target.style.borderColor = 'rgba(168,85,247,0.6)')}
            onBlur={e => (e.target.style.borderColor = 'rgba(168,85,247,0.2)')}
          />

          <motion.button
            type="submit"
            whileHover={isReady ? { scale: 1.02 } : {}}
            whileTap={isReady ? { scale: 0.98 } : {}}
            disabled={!isReady}
            style={{
              width: '100%',
              padding: '16px',
              background: isReady
                ? 'linear-gradient(135deg, #9333ea 0%, #0284c7 100%)'
                : 'rgba(255,255,255,0.08)',
              border: 'none',
              borderRadius: '12px',
              color: isReady ? 'white' : 'var(--text-muted)',
              fontWeight: 700,
              fontSize: '15px',
              cursor: isReady ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'background 0.2s',
            }}
          >
            Launch Intelligence Array
            <ArrowRight size={16} />
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default SetupCompany;
