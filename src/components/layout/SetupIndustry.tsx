import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Building2 } from 'lucide-react';

interface SetupIndustryProps {
  onSelect: (selection: 'retail' | 'corporate') => void;
}

const options: Array<{
  id: 'retail' | 'corporate';
  Icon: typeof ShoppingCart;
  title: string;
  description: string;
}> = [
  {
    id: 'retail',
    Icon: ShoppingCart,
    title: 'Retail',
    description: 'Point-of-sale vendors, inventory, franchise costs, seasonal demand patterns',
  },
  {
    id: 'corporate',
    Icon: Building2,
    title: 'Corporate',
    description: 'SaaS subscriptions, cloud infrastructure, HR tools, enterprise contracts',
  },
];

const SetupIndustry: React.FC<SetupIndustryProps> = ({ onSelect }) => {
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
        style={{ width: '100%', maxWidth: '620px', textAlign: 'center' }}
      >
        <h2 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '12px', color: '#ffffff' }}>
          Select Your{' '}
          <span style={{
            background: 'linear-gradient(135deg, #A855F7 0%, #06B6D4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Industry
          </span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '15px' }}>
          GhostSpend AI will calibrate its 4-agent array to your spending patterns
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          {options.map(({ id, Icon, title, description }, i) => (
            <motion.button
              key={id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03, borderColor: 'rgba(168,85,247,0.6)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(id)}
              style={{
                background: 'rgba(22, 22, 29, 0.7)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                borderRadius: '16px',
                padding: '32px 24px',
                cursor: 'pointer',
                textAlign: 'left',
                backdropFilter: 'blur(20px)',
                color: '#ffffff',
              }}
            >
              <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #A855F7 0%, #06B6D4 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <Icon size={24} color="white" />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>{title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6' }}>
                {description}
              </p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default SetupIndustry;
