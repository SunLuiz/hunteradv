export enum AppStage {
  INPUT = 'INPUT',
  PROCESSING = 'PROCESSING',
  RESULTS = 'RESULTS'
}

export enum LegalArea {
  FAMILIA = 'Direito de Família',
  TRABALHISTA = 'Direito Trabalhista',
  TRIBUTARIO = 'Direito Tributário',
  EMPRESARIAL = 'Direito Empresarial',
  CONSUMIDOR = 'Direito do Consumidor',
  SAUDE = 'Direito Médico/Saúde',
  IMOBILIARIO = 'Direito Imobiliário',
  CRIMINAL = 'Direito Penal'
}

export enum TargetProfile {
  B2C = 'Pessoa Física (B2C)',
  B2B = 'Empresa (B2B)'
}

export interface SearchContext {
  pain: string;
  area: LegalArea;
  profile: TargetProfile;
  role?: string; // For B2B
  location?: string;
  sources?: string[];
}

export interface Lead {
  id: string;
  name: string;
  platform: string;
  painSummary: string;
  contactInfo: string; // Mocked phone/email
  score: number; // 0-100
  ticket: 'Baixo' | 'Médio' | 'Alto' | 'Premium';
  status: 'Novo' | 'Qualificado' | 'Em Contato' | 'Reunião' | 'Finalizados';
  link: string;
}

export interface Dork {
  query: string;
  category: string;
}

export interface MarketAnalysis {
  saturation: 'Baixa' | 'Média' | 'Alta';
  searchVolume: string;
  avgTicket: string;
  bestChannel: string;
  insights: string[];
}

export interface DashboardData {
  market: MarketAnalysis;
  dorks: Dork[];
  leads: Lead[];
  chartData: { name: string; saturation: number; demand: number; z: number }[]; // For scatter plot
}
