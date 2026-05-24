export interface NavItem {
  label: string;
  href: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  logoType: 'tech' | 'cyber' | 'cloud' | 'shield' | 'quantum';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  glowColor: string; 
  accentColor: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  subtext: string;
  trend: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  size: 'large' | 'medium' | 'small';
  iconName: string;
  visualType: 'grid' | 'pulse' | 'chart' | 'radar' | 'secure' | 'speed';
}

export interface TimelineStep {
  step: string;
  title: string;
  description: string;
  techHighlight: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarSeed: string;
}
