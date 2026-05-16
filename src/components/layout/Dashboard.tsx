import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  TrendingDown, AlertTriangle, CheckCircle, Upload, Download,
  Bot, Zap, Shield, BarChart3, Copy, ChevronDown, ChevronUp,
} from 'lucide-react';
import { runMasterAudit } from '../../utils/aiCore';
import { computeHash } from '../../utils/security';
import { downloadOfflineScript } from '../../utils/exportScript';
import type { AuditOutput } from '../../utils/aiCore';

interface DashboardProps {
  companyName: string;
  industry: 'retail' | 'corporate' | null;
}

const EFFORT_COLOR: Record<string, string> = {
  Low: '#10b981',
  Medium: '#f59e0b',
  High: '#ef4444',
};

const TYPE_LABELS: Record<string, string> = {
  zombie_subscription: 'Zombie Subscription',
  duplicate_vendor: 'Duplicate Vendor',
  sla_penalty: 'SLA Penalty',
  model_over_spend: 'Model Over-Spend',
  financial_variance: 'Financial Variance',
};

const AGENTS = [
  { label: 'Spend Intelligence Agent', Icon: Bot },
  { label: 'SLA & Penalty Prevention Agent', Icon: Zap },
  { label: 'Resource Optimization Agent', Icon: Shield },
  { label: 'FinOps Agent', Icon: BarChart3 },
];

const card: React.CSSProperties = {
  background: 'rgba(22, 22, 29, 0.7)',
  border: '1px solid rgba(168, 85, 247, 0.2)',
  borderRadius: '16px',
  padding: '24px',
  backdropFilter: 'blur(20px)',
};

const gradientText: React.CSSProperties = {
  background: 'linear-gradient(135deg, #A855F7 0%, #06B6D4 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const Dashboard: React.FC<DashboardProps> = ({ companyName, industry }) => {
  const [audit, setAudit] = useState<AuditOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedLeak, setExpandedLeak] = useState<string | null>(null);
  const [expandedDraft, setExpandedDraft] = useState<string | null>(null);
  const [csvUploading, setCsvUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    (async () => {
      const hash = await computeHash('ghostspend-v2-offline');
      const result = await runMasterAudit(hash);
      setAudit(result);
      setLoading(false);
    })();
  }, []);

  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCsvUploading(true);
    const text = await file.text();
    const hash = await computeHash(text);
    const result = await runMasterAudit(hash, text);
    setAudit(result);
    setCsvUploading(false);
    if (fileRef.current) fileRef.current.value = '';
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: '24px',
        background: 'var(--bg-main)',
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          style={{
            width: '48px', height: '48px', borderRadius: '50%',
            border: '3px solid rgba(168,85,247,0.2)',
            borderTopColor: '#A855F7',
          }}
        />
        <p style={{ color: 'var(--text-secondary)' }}>
          Initializing 4-Agent Intelligence Array...
        </p>
      </div>
    );
  }

  if (!audit) return null;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', padding: '24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: '32px', flexWrap: 'wrap', gap: '16px',
          }}
        >
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '4px' }}>
              <span style={gradientText}>GhostSpend AI</span>
              {' '}— {companyName}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px', textTransform: 'capitalize' }}>
              {industry} Intelligence Mode ·{' '}
              {audit.api_used ? '🟢 Live LLM Active' : '🟡 High-Fidelity Simulation'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <input
              ref={fileRef}
              type="file"
              accept=".csv"
              style={{ display: 'none' }}
              onChange={handleCsvUpload}
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => fileRef.current?.click()}
              disabled={csvUploading}
              style={{
                padding: '10px 16px',
                background: 'rgba(22, 22, 29, 0.7)',
                border: '1px solid rgba(168, 85, 247, 0.2)',
                borderRadius: '10px',
                color: '#ffffff',
                cursor: csvUploading ? 'wait' : 'pointer',
                fontSize: '13px',
                display: 'flex', alignItems: 'center', gap: '6px',
                opacity: csvUploading ? 0.7 : 1,
              }}
            >
              <Upload size={14} />
              {csvUploading ? 'Analyzing...' : 'Upload CSV'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={downloadOfflineScript}
              style={{
                padding: '10px 16px',
                background: 'linear-gradient(135deg, #9333ea 0%, #0284c7 100%)',
                border: 'none', borderRadius: '10px', color: 'white',
                cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: '6px',
              }}
            >
              <Download size={14} />
              Offline Script
            </motion.button>
          </div>
        </motion.div>

        {/* KPI Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ ...card, gridColumn: 'span 2' } as React.CSSProperties}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <TrendingDown size={16} color="var(--accent-cyan)" />
              <span style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Total Savings Opportunity
              </span>
            </div>
            <div style={{ fontSize: '40px', fontWeight: 900, ...gradientText }}>
              ₹{audit.total_savings_opportunity.toLocaleString()}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '4px' }}>
              Detected across {audit.leaks.length} spend anomalies
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={card}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <AlertTriangle size={16} color="var(--accent-red)" />
              <span style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Leaks Found
              </span>
            </div>
            <div style={{ fontSize: '36px', fontWeight: 900, color: '#ef4444' }}>
              {audit.leaks.length}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={card}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <CheckCircle size={16} color="var(--accent-green)" />
              <span style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Drafts Ready
              </span>
            </div>
            <div style={{ fontSize: '36px', fontWeight: 900, color: '#10b981' }}>
              {audit.negotiation_drafts.length}
            </div>
          </motion.div>
        </div>

        {/* Agent Status Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '12px',
          marginBottom: '24px',
        }}>
          {AGENTS.map(({ label, Icon }, i) => {
            const count = audit.leaks.filter(l => l.agent_source === label).length;
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.08 * i }}
                style={{
                  background: 'rgba(22, 22, 29, 0.7)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '12px',
                  padding: '16px',
                  textAlign: 'center',
                }}
              >
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #A855F7 0%, #06B6D4 100%)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 10px',
                }}>
                  <Icon size={18} color="white" />
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '6px' }}>
                  {label}
                </div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: count > 0 ? '#06B6D4' : 'var(--text-muted)' }}>
                  {count}
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>findings</div>
              </motion.div>
            );
          })}
        </div>

        {/* Trend Chart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ ...card, marginBottom: '24px' }}
        >
          <h3 style={{
            fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)',
            textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px',
          }}>
            30-Day Spend Leak Trend
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={audit.daily_leak_trend} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="date"
                tick={{ fill: '#64748b', fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v: string) => v.slice(5)}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fill: '#64748b', fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  background: '#16161D',
                  border: '1px solid rgba(168,85,247,0.3)',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
                labelStyle={{ color: '#94a3b8' }}
                itemStyle={{ color: '#A855F7' }}
              />
              <Area
                type="monotone"
                dataKey="close"
                stroke="#A855F7"
                strokeWidth={2}
                fill="url(#areaGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Leak Cards */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{
            fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)',
            textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px',
          }}>
            Detected Spend Leaks
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {audit.leaks.map((leak, i) => (
              <motion.div
                key={leak.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                style={{
                  background: 'rgba(22, 22, 29, 0.7)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
              >
                <button
                  onClick={() => setExpandedLeak(expandedLeak === leak.id ? null : leak.id)}
                  style={{
                    width: '100%', padding: '16px 20px',
                    background: 'none', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between', gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                    <span style={{
                      padding: '4px 10px', borderRadius: '6px',
                      fontSize: '10px', fontWeight: 700, whiteSpace: 'nowrap',
                      background: `${EFFORT_COLOR[leak.effort]}20`,
                      color: EFFORT_COLOR[leak.effort],
                    }}>
                      {leak.effort}
                    </span>
                    <div style={{ textAlign: 'left', minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '13px', color: '#ffffff', marginBottom: '2px' }}>
                        {TYPE_LABELS[leak.type] ?? leak.type}
                      </div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{leak.agent_source}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, color: '#06B6D4', fontSize: '15px' }}>
                        ₹{leak.impact.toLocaleString()}
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                        {leak.confidence}% confidence
                      </div>
                    </div>
                    {expandedLeak === leak.id
                      ? <ChevronUp size={14} color="var(--text-muted)" />
                      : <ChevronDown size={14} color="var(--text-muted)" />}
                  </div>
                </button>

                {expandedLeak === leak.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      padding: '0 20px 20px',
                      borderTop: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div style={{
                      paddingTop: '16px',
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '16px',
                    }}>
                      <div>
                        <div style={{
                          fontSize: '11px', color: 'var(--text-muted)',
                          textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px',
                        }}>
                          Root Cause
                        </div>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                          {leak.root_cause}
                        </p>
                      </div>
                      <div>
                        <div style={{
                          fontSize: '11px', color: '#10b981',
                          textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px',
                        }}>
                          Actionable Fix
                        </div>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                          {leak.actionable_fix}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Negotiation Drafts */}
        {audit.negotiation_drafts.length > 0 && (
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{
              fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)',
              textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px',
            }}>
              Auto-Generated Negotiation Drafts
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {audit.negotiation_drafts.map((draft, i) => (
                <motion.div
                  key={draft.vendor}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                  style={{
                    background: 'rgba(22, 22, 29, 0.7)',
                    border: '1px solid rgba(168, 85, 247, 0.2)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    onClick={() => setExpandedDraft(expandedDraft === draft.vendor ? null : draft.vendor)}
                    style={{
                      width: '100%', padding: '16px 20px',
                      background: 'none', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    }}
                  >
                    <span style={{ fontWeight: 600, fontSize: '14px', color: '#ffffff' }}>
                      {draft.vendor}
                    </span>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{
                        fontSize: '11px', color: '#A855F7',
                        background: 'rgba(168,85,247,0.1)',
                        padding: '3px 8px', borderRadius: '4px',
                      }}>
                        Draft Ready
                      </span>
                      {expandedDraft === draft.vendor
                        ? <ChevronUp size={14} color="var(--text-muted)" />
                        : <ChevronDown size={14} color="var(--text-muted)" />}
                    </div>
                  </button>

                  {expandedDraft === draft.vendor && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      style={{ padding: '0 20px 20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}
                    >
                      <pre style={{
                        marginTop: '16px', padding: '16px',
                        background: 'rgba(0,0,0,0.3)', borderRadius: '8px',
                        fontSize: '12px', color: 'var(--text-secondary)',
                        whiteSpace: 'pre-wrap', lineHeight: '1.6', fontFamily: 'monospace',
                      }}>
                        {draft.draft}
                      </pre>
                      <button
                        onClick={() => navigator.clipboard.writeText(draft.draft)}
                        style={{
                          marginTop: '10px', padding: '8px 14px',
                          background: 'rgba(168,85,247,0.15)',
                          border: '1px solid rgba(168,85,247,0.3)',
                          borderRadius: '8px', color: '#A855F7',
                          cursor: 'pointer', fontSize: '12px',
                          display: 'flex', alignItems: 'center', gap: '6px',
                        }}
                      >
                        <Copy size={12} />
                        Copy Draft
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          textAlign: 'center', padding: '24px 0',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '11px' }}>
            Integrity Hash:{' '}
            <code style={{ fontFamily: 'monospace', color: '#A855F7' }}>
              {audit.offline_logic_hash.slice(0, 24)}...
            </code>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
