export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected';

export type ActiveTab = 'home' | 'locations' | 'settings';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface VpnServer {
  id: string;
  countryCode: string;
  countryName: string;
  name: string;
  city: string;
  protocol: 'UDP' | 'HTTPS' | 'WireGuard';
  pingMs: number;
  publicIp: string;
  loadPercent: number;
}

export interface CountryGroup {
  code: string;
  name: string;
  servers: VpnServer[];
}

export interface DnsOption {
  id: string;
  label: string;
  subtitle: string;
  address: string;
}

export interface SplitTunnelApp {
  id: string;
  packageName: string;
  name: string;
  category: string;
  bypassVpn: boolean;
}

export interface SessionStats {
  downloadRateBps: number;
  uploadRateBps: number;
  totalDownloadBytes: number;
  totalUploadBytes: number;
  pingMs: number;
  durationSeconds: number;
}
