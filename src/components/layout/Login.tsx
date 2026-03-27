import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { Shield, Zap, Lock, Server, Target, Building2, Sparkles, TrendingUp, Globe, Brain } from 'lucide-react';

// ─── Animations ───────────────────────────────────────────────────────────────
const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 30px rgba(6, 182, 212, 0.4), 0 0 60px rgba(168, 85, 247, 0.2); }
  50% { box-shadow: 0 0 60px rgba(6, 182, 212, 0.8), 0 0 100px rgba(168, 85, 247, 0.5); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

// ─── Page Shell ───────────────────────────────────────────────────────────────
const PageWrapper = styled.div`
  width: 100vw;
  min-height: 100vh;
  background: var(--bg-main);
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;

  &::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: 
      radial-gradient(ellipse at 20% 20%, rgba(168, 85, 247, 0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 80%, rgba(6, 182, 212, 0.08) 0%, transparent 50%),
      linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
    background-size: 100% 100%, 100% 100%, 50px 50px, 50px 50px;
    pointer-events: none;
    z-index: 0;
  }
`;

// ─── Hero Section (Split Screen) ─────────────────────────────────────────────
const HeroPane = styled.div`
  display: flex;
  width: 100%;
  min-height: 100vh;
  position: relative;
  z-index: 1;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const LeftPanel = styled.div`
  flex: 1.3;
  padding: 60px 80px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const RightPanel = styled.div`
  flex: 0.7;
  background: rgba(11, 11, 14, 0.8);
  backdrop-filter: blur(40px);
  border-left: 1px solid rgba(168, 85, 247, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 40px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(168, 85, 247, 0.1), transparent 70%);
    top: -100px;
    right: -100px;
  }
`;

const LogoBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 40px;

  span {
    font-family: 'Outfit', sans-serif;
    font-size: 1.6rem;
    font-weight: 800;
    color: #fff;
  }
`;

const HeroBadge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(168, 85, 247, 0.1);
  border: 1px solid rgba(168, 85, 247, 0.3);
  border-radius: 100px;
  color: #C084FC;
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 28px;
`;

const HeroTitle = styled.h1`
  font-family: 'Outfit', sans-serif;
  font-size: clamp(2.8rem, 5vw, 4rem);
  font-weight: 800;
  line-height: 1.1;
  color: #fff;
  margin-bottom: 20px;

  span {
    display: block;
    background: linear-gradient(135deg, #A855F7 0%, #06B6D4 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: ${shimmer} 4s linear infinite;
  }
`;

const HeroDesc = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.7;
  max-width: 520px;
  margin-bottom: 36px;
`;

const EngineSteps = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 24px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.05);
  border-left: 3px solid var(--accent-cyan);
  border-radius: 12px;
`;

const Step = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.5;

  strong { color: var(--text-primary); }
`;

const StepNum = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, #A855F7, #06B6D4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Outfit', sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  color: #000;
  flex-shrink: 0;
`;

// ─── Login Box ────────────────────────────────────────────────────────────────
const LoginCard = styled(motion.div)`
  width: 100%;
  max-width: 380px;
  position: relative;
  z-index: 1;
`;

const LoginTitle = styled.h2`
  font-family: 'Outfit', sans-serif;
  font-size: 2rem;
  font-weight: 800;
  color: #fff;
  margin-bottom: 8px;
  text-align: center;
`;

const LoginSub = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  color: var(--text-muted);
  text-align: center;
  margin-bottom: 36px;
`;

const MainCTA = styled(motion.button)`
  width: 100%;
  padding: 18px;
  background: linear-gradient(135deg, #A855F7, #06B6D4);
  border: none;
  border-radius: 12px;
  color: #000;
  font-family: 'Outfit', sans-serif;
  font-size: 1.15rem;
  font-weight: 800;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  animation: ${pulseGlow} 2.5s ease-in-out infinite;
  margin-bottom: 16px;
  transition: transform 0.2s;

  &:hover { transform: scale(1.02); }
`;

const GoogleBtn = styled(motion.button)`
  width: 100%;
  padding: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  color: #fff;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.3s;
  margin-bottom: 12px;

  &:hover {
    background: rgba(255,255,255,0.08);
    border-color: rgba(168, 85, 247, 0.4);
  }
`;

const OrDivider = styled.div`
  color: var(--text-muted);
  font-size: 0.8rem;
  font-family: 'Inter';
  text-align: center;
  position: relative;
  margin: 16px 0;

  &::before, &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 40%;
    height: 1px;
    background: rgba(255,255,255,0.08);
  }
  &::before { left: 0; }
  &::after { right: 0; }
`;

const SecurityNote = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: 'Inter', sans-serif;
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-top: 20px;
`;

// ─── Below-Fold Sections ─────────────────────────────────────────────────────
const Section = styled.div`
  position: relative;
  z-index: 1;
  padding: 100px 80px;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) { padding: 60px 24px; }
`;

const SectionLabel = styled.div`
  text-align: center;
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent-cyan);
  margin-bottom: 16px;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-family: 'Outfit', sans-serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  color: #fff;
  margin-bottom: 16px;
`;

const SectionDesc = styled.p`
  text-align: center;
  font-family: 'Inter';
  color: var(--text-secondary);
  font-size: 1.05rem;
  max-width: 650px;
  margin: 0 auto 64px;
  line-height: 1.6;
`;

const SectionDivider = styled.div`
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(168,85,247,0.3), rgba(6,182,212,0.3), transparent);
`;

// ─── Why Us Cards ─────────────────────────────────────────────────────────────
const WhyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px;
`;

const WhyCard = styled(motion.div)<{ $color: string }>`
  background: rgba(22, 22, 29, 0.6);
  backdropfilter: blur(20px);
  border: 1px solid rgba(255,255,255,0.05);
  border-top: 3px solid ${p => p.$color};
  border-radius: 16px;
  padding: 36px;

  &:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
  transition: transform 0.3s, box-shadow 0.3s;
`;

const WhyIcon = styled.div<{ $color: string }>`
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: ${p => p.$color}18;
  border: 1px solid ${p => p.$color}40;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.$color};
  animation: ${float} 4s ease-in-out infinite;
  margin-bottom: 20px;
`;

const WhyTitle = styled.h3`
  font-family: 'Outfit';
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 10px;
`;

const WhyDesc = styled.p`
  font-family: 'Inter';
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.6;
`;

const WhyTag = styled.span<{ $color: string }>`
  display: inline-block;
  margin-top: 16px;
  padding: 4px 10px;
  border-radius: 100px;
  font-family: 'Inter';
  font-size: 0.75rem;
  font-weight: 600;
  background: ${p => p.$color}18;
  color: ${p => p.$color};
`;

// ─── Future Scope Cards ───────────────────────────────────────────────────────
const FutureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
`;

const FutureCard = styled(motion.div)`
  background: rgba(22, 22, 29, 0.4);
  border: 1px dashed rgba(168,85,247,0.25);
  border-radius: 16px;
  padding: 32px;
  position: relative;
  overflow: hidden;

  &::before {
    content: 'UPCOMING';
    position: absolute;
    top: 16px; right: -24px;
    background: rgba(168,85,247,0.2);
    color: #A855F7;
    font-family: 'Inter';
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    padding: 4px 36px;
    transform: rotate(45deg);
  }

  &:hover { border-color: rgba(168,85,247,0.5); }
  transition: border-color 0.3s;
`;

const FutureTitle = styled.h4`
  font-family: 'Outfit';
  font-size: 1.1rem;
  font-weight: 700;
  color: #fff;
  margin: 16px 0 8px;
`;

const FutureDesc = styled.p`
  font-family: 'Inter';
  font-size: 0.88rem;
  color: var(--text-muted);
  line-height: 1.5;
`;

// ─── Stats Bar ────────────────────────────────────────────────────────────────
const StatsBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 80px;
  padding: 60px 0;
  border-top: 1px solid rgba(255,255,255,0.04);
  border-bottom: 1px solid rgba(255,255,255,0.04);

  @media (max-width: 768px) { gap: 40px; flex-wrap: wrap; }
`;

const Stat = styled.div`
  text-align: center;

  h3 {
    font-family: 'Outfit';
    font-size: 3rem;
    font-weight: 800;
    background: linear-gradient(135deg, #A855F7, #06B6D4);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 4px;
  }
  p {
    font-family: 'Inter';
    font-size: 0.9rem;
    color: var(--text-muted);
  }
`;

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer = styled.div`
  text-align: center;
  padding: 40px;
  font-family: 'Inter';
  font-size: 0.85rem;
  color: var(--text-muted);
  position: relative;
  z-index: 1;
`;

interface Props {
  onLogin: () => void;
}

const Login: React.FC<Props> = ({ onLogin }) => {
  return (
    <PageWrapper>

      {/* ─── HERO: Split Screen ──────────────────────────────────────────── */}
      <HeroPane>
        <LeftPanel>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <LogoBrand>
              <Shield size={28} color="var(--accent-cyan)" />
              <span>GhostSpend AI</span>
            </LogoBrand>

            <HeroBadge initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Zap size={12} /> The World's First Agentic Cost-Recovery Platform
            </HeroBadge>

            <HeroTitle>
              Stop the Bleed.<br />
              <span>Manifest Profit.</span>
            </HeroTitle>

            <HeroDesc>
              Every enterprise is losing money silently—through zombie subscriptions, duplicate vendor contracts, missed SLA penalties, and cloud waste. 
              GhostSpend AI hunts it all down in seconds and automatically claws it back.
            </HeroDesc>

            <EngineSteps>
              <Step><StepNum>1</StepNum><div><strong>Ingest:</strong> Upload raw operational CSVs — billing, SaaS usage, vendor SLAs.</div></Step>
              <Step><StepNum>2</StepNum><div><strong>Scrub:</strong> All PII is stripped locally in-browser before any AI sees it.</div></Step>
              <Step><StepNum>3</StepNum><div><strong>Hunt:</strong> Groq-powered Agent Swarm decodes patterns against live market baselines.</div></Step>
              <Step><StepNum>4</StepNum><div><strong>Clawback:</strong> Sentinel generates legally-sound vendor deduction notices automatically.</div></Step>
            </EngineSteps>
          </motion.div>
        </LeftPanel>

        <RightPanel>
          <LoginCard initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
            <LoginTitle>Access the Vault</LoginTitle>
            <LoginSub>Enterprise Authentication Required</LoginSub>

            <MainCTA onClick={onLogin} whileTap={{ scale: 0.97 }}>
              <Lock size={20} /> Enter Secure Platform
            </MainCTA>

            <OrDivider>OR</OrDivider>

            <GoogleBtn onClick={onLogin} whileTap={{ scale: 0.98 }}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </GoogleBtn>

            <GoogleBtn onClick={onLogin} whileTap={{ scale: 0.98 }} style={{ borderColor: 'rgba(6,182,212,0.3)', color: 'var(--accent-cyan)' }}>
              <Building2 size={16} /> Enterprise SSO Login
            </GoogleBtn>

            <SecurityNote>
              <Lock size={12} /> Zero-Knowledge Architecture · PII Scrubbed Locally
            </SecurityNote>
          </LoginCard>
        </RightPanel>
      </HeroPane>

      {/* ─── Stats Bar ───────────────────────────────────────────────────── */}
      <StatsBar>
        <Stat><h3>4</h3><p>Specialized AI Agents</p></Stat>
        <Stat><h3>98%</h3><p>Leak Detection Accuracy</p></Stat>
        <Stat><h3>₹0</h3><p>Data Leaves Your Browser</p></Stat>
        <Stat><h3>60s</h3><p>Time to First Insight</p></Stat>
      </StatsBar>

      <SectionDivider />

      {/* ─── WHY US Section ──────────────────────────────────────────────── */}
      <Section>
        <SectionLabel>Competitive Advantage</SectionLabel>
        <SectionTitle>Why GhostSpend Outperforms Everything</SectionTitle>
        <SectionDesc>Traditional audit tools give you a spreadsheet. We give you an autonomous recovery engine that works while you sleep.</SectionDesc>

        <WhyGrid>
          <WhyCard $color="#06B6D4" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <WhyIcon $color="#06B6D4"><Target size={24} /></WhyIcon>
            <WhyTitle>Autonomous 4-Agent Swarm</WhyTitle>
            <WhyDesc>No dashboard tells you to "check" costs. Our swarm proactively hunts across Spend, SLA, Resources, and FinOps simultaneously—like having 4 expert analysts on 24/7 duty.</WhyDesc>
            <WhyTag $color="#06B6D4">vs. Static Dashboards</WhyTag>
          </WhyCard>

          <WhyCard $color="#A855F7" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <WhyIcon $color="#A855F7"><Lock size={24} /></WhyIcon>
            <WhyTitle>Zero-Knowledge Data Vault</WhyTitle>
            <WhyDesc>Competitors send your raw financial data to their servers. We PII-scrub everything in-browser with a cryptographic audit trail, ensuring you stay GDPR & SOC2 compliant by default.</WhyDesc>
            <WhyTag $color="#A855F7">vs. Cloud-First Competitors</WhyTag>
          </WhyCard>

          <WhyCard $color="#10B981" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <WhyIcon $color="#10B981"><Sparkles size={24} /></WhyIcon>
            <WhyTitle>Sentinel Negotiation Engine</WhyTitle>
            <WhyDesc>Finding leaks isn't enough. The Sentinel auto-generates legally defensible vendor deduction notices, SLA breach letters, and contract cancellation drafts. Recovery is automated, not manual.</WhyDesc>
            <WhyTag $color="#10B981">vs. Manual Audit Firms</WhyTag>
          </WhyCard>

          <WhyCard $color="#F59E0B" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <WhyIcon $color="#F59E0B"><TrendingUp size={24} /></WhyIcon>
            <WhyTitle>OHLC Candlestick Analytics</WhyTitle>
            <WhyDesc>We're the only cost-intelligence platform using proprietary financial candlestick charting to visualize daily operational variance — the same technique used by Wall Street traders.</WhyDesc>
            <WhyTag $color="#F59E0B">vs. Basic Bar Charts</WhyTag>
          </WhyCard>

          <WhyCard $color="#EC4899" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            <WhyIcon $color="#EC4899"><Server size={24} /></WhyIcon>
            <WhyTitle>Offline-Ready Architecture</WhyTitle>
            <WhyDesc>Export a Python-based local auditor script that works with zero internet on air-gapped enterprise environments — critical for defense, banking, and government sectors.</WhyDesc>
            <WhyTag $color="#EC4899">vs. SaaS-Only Platforms</WhyTag>
          </WhyCard>

          <WhyCard $color="#8B5CF6" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}>
            <WhyIcon $color="#8B5CF6"><Brain size={24} /></WhyIcon>
            <WhyTitle>Groq-Powered Speed</WhyTitle>
            <WhyDesc>Powered by the world's fastest LLM inference engine (Groq), our agents produce full cost audit reports in under 60 seconds — not hours like traditional consulting engagements.</WhyDesc>
            <WhyTag $color="#8B5CF6">vs. Consulting Firms</WhyTag>
          </WhyCard>
        </WhyGrid>
      </Section>

      <SectionDivider />

      {/* ─── FUTURE SCOPE Section ────────────────────────────────────────── */}
      <Section>
        <SectionLabel>Product Roadmap</SectionLabel>
        <SectionTitle>Where We're Headed</SectionTitle>
        <SectionDesc>This is just the beginning. The GhostSpend AI roadmap expands into a full Enterprise Profit Operating System.</SectionDesc>

        <FutureGrid>
          <FutureCard initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Globe size={28} color="#A855F7" />
            <FutureTitle>Multi-ERP Integration</FutureTitle>
            <FutureDesc>Direct API connectors to SAP, Oracle NetSuite, QuickBooks, and Tally — pulling live financial data without CSV uploads.</FutureDesc>
          </FutureCard>

          <FutureCard initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <Brain size={28} color="#06B6D4" />
            <FutureTitle>Predictive Leak Forecasting</FutureTitle>
            <FutureDesc>A time-series LSTM model that predicts which vendor contracts are likely to generate SLA breaches in the next 90 days, before they happen.</FutureDesc>
          </FutureCard>

          <FutureCard initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <Building2 size={28} color="#10B981" />
            <FutureTitle>Procurement Autopilot</FutureTitle>
            <FutureDesc>An AI agent that autonomously renegotiates vendor contracts, submits RFQs, and benchmarks pricing against real-time market rates — without human intervention.</FutureDesc>
          </FutureCard>

          <FutureCard initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <Zap size={28} color="#F59E0B" />
            <FutureTitle>WhatsApp / Slack Alerts</FutureTitle>
            <FutureDesc>Real-time anomaly push notifications to Slack, MS Teams, or WhatsApp the moment the Sentinel detects a new cost spike or SLA breach event.</FutureDesc>
          </FutureCard>

          <FutureCard initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            <TrendingUp size={28} color="#EC4899" />
            <FutureTitle>Blockchain Audit Ledger</FutureTitle>
            <FutureDesc>Immutable, tamper-proof audit trails stored on a permissioned blockchain — giving finance and compliance teams legally defensible evidence for every decision.</FutureDesc>
          </FutureCard>

          <FutureCard initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}>
            <Sparkles size={28} color="#8B5CF6" />
            <FutureTitle>Industry Benchmarking</FutureTitle>
            <FutureDesc>Compare your spend efficiency anonymously against 10,000+ businesses in your industry vertical and get a GhostScore™ ranking — a new standard for financial hygiene.</FutureDesc>
          </FutureCard>
        </FutureGrid>
      </Section>

      <Footer>
        <div style={{ marginBottom: '8px', fontFamily: 'Outfit', fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>GhostSpend AI</div>
        © 2026 · Enterprise Profit Recovery Platform · Zero-Knowledge Architecture · Built with Groq LLM Intelligence
      </Footer>

    </PageWrapper>
  );
};

export default Login;
