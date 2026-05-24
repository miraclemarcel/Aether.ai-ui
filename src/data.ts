import { ServiceItem, StatItem, FeatureItem, TimelineStep, Testimonial, ClientLogo } from './types';

export const NAV_ITEMS = [
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Bento Features', href: '#features' },
  { label: 'Process', href: '#process' },
  { label: 'Dashboard', href: '#showcase' },
  { label: 'Testimonials', href: '#testimonials' },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { id: '1', name: 'Aetheris', logoType: 'tech' },
  { id: '2', name: 'Chronos Cloud', logoType: 'cloud' },
  { id: '3', name: 'Sentinel Shield', logoType: 'shield' },
  { id: '4', name: 'Quantum Core', logoType: 'quantum' },
  { id: '5', name: 'Helix Systems', logoType: 'cyber' },
  { id: '6', name: 'Spectron Labs', logoType: 'tech' },
  { id: '7', name: 'Vortex AI', logoType: 'cloud' },
  { id: '8', name: 'Apex Secure', logoType: 'shield' },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'ai-infra',
    title: 'AI Infrastructure',
    description: 'Bespoke large-scale clusters running hyper-optimized neural hardware pipelines with automatic inference compiling.',
    iconName: 'Cpu',
    glowColor: 'from-blue-600/20 to-indigo-600/30',
    accentColor: 'text-blue-400',
  },
  {
    id: 'ent-auto',
    title: 'Enterprise Automation',
    description: 'Cognitive process bots capable of parsing multi-modal workstreams and self-correcting structural errors.',
    iconName: 'Play',
    glowColor: 'from-purple-600/20 to-pink-600/30',
    accentColor: 'text-purple-400',
  },
  {
    id: 'cloud-sys',
    title: 'Cloud Systems',
    description: 'Multi-region sovereign architectures with zero-latency caching, decentralized load profiles, and edge deployment.',
    iconName: 'Cloud',
    glowColor: 'from-cyan-600/20 to-blue-600/30',
    accentColor: 'text-cyan-400',
  },
  {
    id: 'intel-analytics',
    title: 'Intelligent Analytics',
    description: 'Transform vast streams of unstructured telemetry into dynamic semantic graphs with zero delay.',
    iconName: 'BarChart3',
    glowColor: 'from-emerald-600/20 to-teal-600/30',
    accentColor: 'text-emerald-400',
  },
  {
    id: 'ai-agents',
    title: 'AI Agents',
    description: 'Autonomous agent swarms executing production-tier tasks. Standardized with deep reasoning loops.',
    iconName: 'Bot',
    glowColor: 'from-violet-600/20 to-purple-600/30',
    accentColor: 'text-violet-400',
  },
  {
    id: 'workflow-auto',
    title: 'Workflow Automation',
    description: 'Visual logic synthesizers connecting legacy enterprise ERPs directly to generative neural processors.',
    iconName: 'GitBranch',
    glowColor: 'from-pink-600/20 to-rose-600/30',
    accentColor: 'text-pink-400',
  },
  {
    id: 'b2b-saas',
    title: 'B2B SaaS Platforms',
    description: 'Multi-tenant control interfaces complete with advanced team workspaces, nested projects, and modular licensing.',
    iconName: 'Layers',
    glowColor: 'from-indigo-600/20 to-blue-600/30',
    accentColor: 'text-indigo-400',
  },
  {
    id: 'api-integrations',
    title: 'API Integrations',
    description: 'Low-latency universal end-points supporting dynamic payload shapes, automated rate-limiting, and deep security grids.',
    iconName: 'Zap',
    glowColor: 'from-amber-600/20 to-orange-600/30',
    accentColor: 'text-amber-400',
  },
  {
    id: 'data-intel',
    title: 'Data Intelligence',
    description: 'Continuous ingest pipeline structured using vector indices, neural embeddings, and high-fidelity indexing tables.',
    iconName: 'Database',
    glowColor: 'from-teal-600/20 to-cyan-600/30',
    accentColor: 'text-teal-400',
  },
  {
    id: 'ai-security',
    title: 'AI Security Systems',
    description: 'Quantum-safe cryptographic handshakes paired with predictive anomaly-detection and proactive threat mitigation.',
    iconName: 'ShieldAlert',
    glowColor: 'from-red-600/20 to-orange-600/30',
    accentColor: 'text-red-400',
  },
];

export const STATS_LIST: StatItem[] = [
  {
    id: 'stat-inference',
    value: '99.998%',
    label: 'Uptime Reliability',
    subtext: 'Global distributed nodes',
    trend: '+0.002% variance',
  },
  {
    id: 'stat-processing',
    value: '14.2ms',
    label: 'Avg Response Latency',
    subtext: 'Edge edge processing networks',
    trend: '-32% from v2.4',
  },
  {
    id: 'stat-automation',
    value: '12.8x',
    label: 'AI Efficiency Lift',
    subtext: 'Compared to traditional cloud',
    trend: 'Independently audited',
  },
  {
    id: 'stat-scale',
    value: '45.2M',
    label: 'Active Agent Swarms',
    subtext: 'Sovereign orchestrations',
    trend: '+122% YoY growth',
  },
];

export const FEATURES_BENTO: FeatureItem[] = [
  {
    id: 'fb-1',
    title: 'AI-Powered Autonomous Workflows',
    description: 'Deploy agents that adapt of dynamic environments. When standard variables change, Aether agents restructure the action pipeline without halting production systems.',
    size: 'large',
    iconName: 'Cpu',
    visualType: 'pulse',
  },
  {
    id: 'fb-2',
    title: 'Real-Time Neural Processing',
    description: 'Analyze multi-region sensory and system telemetry with sub-millisecond response frameworks. Built on low-level Rust runtimes and native kernel scheduling.',
    size: 'medium',
    iconName: 'Activity',
    visualType: 'chart',
  },
  {
    id: 'fb-3',
    title: 'Military-Grade Enterprise Security',
    description: 'End-to-end zero-trust network logic wrapped in post-quantum key cryptography. Full alignment with Soc2-TypeII and sovereign security requirements.',
    size: 'small',
    iconName: 'Shield',
    visualType: 'secure',
  },
  {
    id: 'fb-4',
    title: 'Self-Scaling Cloud Backplanes',
    description: 'Autonomic workload load balancing that predicts usage spikes up to 4 minutes ahead of onset using historical LSTM projection queues.',
    size: 'medium',
    iconName: 'CloudLightning',
    visualType: 'radar',
  },
  {
    id: 'fb-5',
    title: 'Predictive Threat Intelligence',
    description: 'Proactively identify malicious injection vectors at the ingress layers before query synthesis gets compiled into memory blocks.',
    size: 'small',
    iconName: 'Eye',
    visualType: 'grid',
  },
  {
    id: 'fb-6',
    title: 'Omnipresent Automation Orchestrators',
    description: 'Instantly connect 400+ legacy enterprise protocol systems to high-dimension models using zero-dependency secure network adapters.',
    size: 'large',
    iconName: 'Shuffle',
    visualType: 'speed',
  },
];

export const PROCESS_TIMELINE: TimelineStep[] = [
  {
    step: '01',
    title: 'Deep Discovery',
    description: 'Our context discovery bots crawl your historical codebases, data warehouses, and API endpoints to extract complete institutional operational logic.',
    techHighlight: 'Natural Context Graph Generation',
  },
  {
    step: '02',
    title: 'Neural Architecture',
    description: 'Automated synthesis engines generate target blueprints of multi-agent clusters customized for your workload density and regulation vectors.',
    techHighlight: 'Sovereign Network Blueprints',
  },
  {
    step: '03',
    title: 'Low-Latency Development',
    description: 'Our proprietary compiler constructs clean schemas and highly reliable proxy paths, connecting legacy models directly to your dynamic edge nodes.',
    techHighlight: 'Type-Safe Ingress Pipeline',
  },
  {
    step: '04',
    title: 'AI Guardrail Integration',
    description: 'We layer dual-vector verification rules around all inference entrypoints, protecting your network from anomalous query injections and memory leakage.',
    techHighlight: 'Dual-Vector Security Ring',
  },
  {
    step: '05',
    title: 'Silent Shadow Deploy',
    description: 'The systems initiate in full read-only shadow-mode, comparing outputs side-by-side with old protocols over millions of transactions without risk.',
    techHighlight: 'Shadow-Mode Telemetry Feed',
  },
  {
    step: '06',
    title: 'Autonomic Scaling',
    description: 'Production logic is fully transitioned and edge-replicated globally, self-tuning compute targets across redundant sub-networks dynamically.',
    techHighlight: 'Federated Edge Core',
  },
];

export const TESTIMONIALS_LIST: Testimonial[] = [
  {
    id: 't-1',
    name: 'Seraphina Vance',
    role: 'VP of Enterprise Infrastructure',
    company: 'Novatech Global',
    content: 'Migrating our core database clusters to Aether’s self-scaling infrastructure felt like moving from a steam engine to a hyperdrive. Our latency plummeted from 120ms to a constant 14ms globally.',
    avatarSeed: 'seraphina',
  },
  {
    id: 't-2',
    name: 'Marcus Kael',
    role: 'Principal Security Architect',
    company: 'Sovereign Bank Corp',
    content: 'The Dual-Vector Security Ring is the first threat mitigation paradigm that actually works pre-compilation. It successfully caught a sophisticated custom injection vector on day three.',
    avatarSeed: 'marcus',
  },
  {
    id: 't-3',
    name: 'Evelyn Sterling',
    role: 'Chief of Automation Flow',
    company: 'Apex Logistics',
    content: 'Aether’s autonomous agent swarms managed our entire high-velocity freight dispatch routing in shadow mode with absolute precision, improving peak throughput metrics by 41.2% in three weeks.',
    avatarSeed: 'evelyn',
  },
  {
    id: 't-4',
    name: 'Devon Takahashi',
    role: 'Director of AI platforms',
    company: 'NeuraNet International',
    content: 'We integrated Aether APIs directly into our federated model training arrays. Standard compile cycles now execute in under 4 minutes compared to our legacy 1-hour pipelines.',
    avatarSeed: 'devon',
  },
];
