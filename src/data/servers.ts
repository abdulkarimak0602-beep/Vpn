import { CountryGroup, DnsOption, SplitTunnelApp, VpnServer } from '../types/vpn';

export const COUNTRY_GROUPS: CountryGroup[] = [
  {
    code: 'JP',
    name: 'Japan',
    servers: [
      { id: 'jp-tyo-1', countryCode: 'JP', countryName: 'Japan', name: 'Tokyo · Standard', city: 'Tokyo', protocol: 'WireGuard', pingMs: 54, publicIp: '103.152.220.41', loadPercent: 32 },
      { id: 'jp-tyo-2', countryCode: 'JP', countryName: 'Japan', name: 'Tokyo · Streaming', city: 'Tokyo', protocol: 'HTTPS', pingMs: 58, publicIp: '103.152.220.89', loadPercent: 48 },
      { id: 'jp-osa-1', countryCode: 'JP', countryName: 'Japan', name: 'Osaka · Gaming', city: 'Osaka', protocol: 'UDP', pingMs: 62, publicIp: '45.76.211.14', loadPercent: 27 },
      { id: 'jp-osa-2', countryCode: 'JP', countryName: 'Japan', name: 'Osaka · Low Latency', city: 'Osaka', protocol: 'WireGuard', pingMs: 65, publicIp: '45.76.211.98', loadPercent: 19 },
    ],
  },
  {
    code: 'SG',
    name: 'Singapore',
    servers: [
      { id: 'sg-1', countryCode: 'SG', countryName: 'Singapore', name: 'Marina · Core 1', city: 'Singapore', protocol: 'WireGuard', pingMs: 38, publicIp: '139.180.142.19', loadPercent: 41 },
      { id: 'sg-2', countryCode: 'SG', countryName: 'Singapore', name: 'Marina · Core 2', city: 'Singapore', protocol: 'UDP', pingMs: 41, publicIp: '139.180.142.73', loadPercent: 35 },
      { id: 'sg-3', countryCode: 'SG', countryName: 'Singapore', name: 'Jurong · Gaming', city: 'Singapore', protocol: 'UDP', pingMs: 36, publicIp: '45.32.118.22', loadPercent: 52 },
      { id: 'sg-4', countryCode: 'SG', countryName: 'Singapore', name: 'Jurong · VoIP', city: 'Singapore', protocol: 'UDP', pingMs: 43, publicIp: '45.32.118.64', loadPercent: 28 },
      { id: 'sg-5', countryCode: 'SG', countryName: 'Singapore', name: 'Changi · Streaming', city: 'Singapore', protocol: 'HTTPS', pingMs: 45, publicIp: '149.28.133.11', loadPercent: 61 },
      { id: 'sg-6', countryCode: 'SG', countryName: 'Singapore', name: 'Changi · Privacy', city: 'Singapore', protocol: 'WireGuard', pingMs: 44, publicIp: '149.28.133.87', loadPercent: 22 },
      { id: 'sg-7', countryCode: 'SG', countryName: 'Singapore', name: 'Sentosa · Fast 1', city: 'Singapore', protocol: 'WireGuard', pingMs: 39, publicIp: '207.148.72.104', loadPercent: 30 },
      { id: 'sg-8', countryCode: 'SG', countryName: 'Singapore', name: 'Sentosa · Fast 2', city: 'Singapore', protocol: 'HTTPS', pingMs: 47, publicIp: '207.148.72.142', loadPercent: 44 },
      { id: 'sg-9', countryCode: 'SG', countryName: 'Singapore', name: 'Central · Multi-Hop', city: 'Singapore', protocol: 'HTTPS', pingMs: 53, publicIp: '66.42.51.19', loadPercent: 18 },
      { id: 'sg-10', countryCode: 'SG', countryName: 'Singapore', name: 'Central · Backup', city: 'Singapore', protocol: 'UDP', pingMs: 49, publicIp: '66.42.51.201', loadPercent: 15 },
    ],
  },
  {
    code: 'BD',
    name: 'Bangladesh',
    servers: [
      { id: 'bd-dhk-1', countryCode: 'BD', countryName: 'Bangladesh', name: 'Gaming/VoIP', city: 'Dhaka', protocol: 'UDP', pingMs: 42, publicIp: '103.191.178.187', loadPercent: 34 },
    ],
  },
  {
    code: 'IN',
    name: 'India',
    servers: [
      { id: 'in-bom-1', countryCode: 'IN', countryName: 'India', name: 'Mumbai · Standard', city: 'Mumbai', protocol: 'WireGuard', pingMs: 52, publicIp: '65.20.71.14', loadPercent: 47 },
      { id: 'in-bom-2', countryCode: 'IN', countryName: 'India', name: 'Mumbai · Gaming', city: 'Mumbai', protocol: 'UDP', pingMs: 49, publicIp: '65.20.71.92', loadPercent: 39 },
      { id: 'in-del-1', countryCode: 'IN', countryName: 'India', name: 'New Delhi · Core', city: 'New Delhi', protocol: 'HTTPS', pingMs: 58, publicIp: '139.84.132.44', loadPercent: 31 },
      { id: 'in-del-2', countryCode: 'IN', countryName: 'India', name: 'New Delhi · VoIP', city: 'New Delhi', protocol: 'UDP', pingMs: 61, publicIp: '139.84.132.118', loadPercent: 25 },
      { id: 'in-blr-1', countryCode: 'IN', countryName: 'India', name: 'Bengaluru · Cloud', city: 'Bengaluru', protocol: 'WireGuard', pingMs: 55, publicIp: '139.84.168.71', loadPercent: 33 },
      { id: 'in-maa-1', countryCode: 'IN', countryName: 'India', name: 'Chennai · Direct', city: 'Chennai', protocol: 'HTTPS', pingMs: 56, publicIp: '139.84.172.30', loadPercent: 21 },
    ],
  },
  {
    code: 'US',
    name: 'USA',
    servers: [
      { id: 'us-nyc-1', countryCode: 'US', countryName: 'USA', name: 'New York · East', city: 'New York', protocol: 'WireGuard', pingMs: 138, publicIp: '45.63.14.92', loadPercent: 54 },
      { id: 'us-lax-1', countryCode: 'US', countryName: 'USA', name: 'Los Angeles · West', city: 'Los Angeles', protocol: 'UDP', pingMs: 124, publicIp: '104.238.152.71', loadPercent: 42 },
      { id: 'us-mia-1', countryCode: 'US', countryName: 'USA', name: 'Miami · Streaming', city: 'Miami', protocol: 'HTTPS', pingMs: 146, publicIp: '108.61.188.39', loadPercent: 37 },
    ],
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    servers: [
      { id: 'gb-lon-1', countryCode: 'GB', countryName: 'United Kingdom', name: 'London · Docklands', city: 'London', protocol: 'WireGuard', pingMs: 112, publicIp: '192.248.154.63', loadPercent: 44 },
    ],
  },
  {
    code: 'AU',
    name: 'Australia',
    servers: [
      { id: 'au-syd-1', countryCode: 'AU', countryName: 'Australia', name: 'Sydney · Harbour', city: 'Sydney', protocol: 'WireGuard', pingMs: 118, publicIp: '107.191.56.114', loadPercent: 29 },
    ],
  },
  {
    code: 'DE',
    name: 'Germany',
    servers: [
      { id: 'de-fra-1', countryCode: 'DE', countryName: 'Germany', name: 'Frankfurt · Privacy', city: 'Frankfurt', protocol: 'WireGuard', pingMs: 106, publicIp: '95.179.240.82', loadPercent: 38 },
    ],
  },
  {
    code: 'KR',
    name: 'South Korea',
    servers: [
      { id: 'kr-icn-1', countryCode: 'KR', countryName: 'South Korea', name: 'Seoul · Gaming', city: 'Seoul', protocol: 'UDP', pingMs: 68, publicIp: '141.164.48.211', loadPercent: 31 },
    ],
  },
  {
    code: 'ES',
    name: 'Spain',
    servers: [
      { id: 'es-mad-1', countryCode: 'ES', countryName: 'Spain', name: 'Madrid · Standard', city: 'Madrid', protocol: 'HTTPS', pingMs: 129, publicIp: '209.250.236.49', loadPercent: 24 },
    ],
  },
  {
    code: 'NL',
    name: 'Netherlands',
    servers: [
      { id: 'nl-ams-1', countryCode: 'NL', countryName: 'Netherlands', name: 'Amsterdam · Core', city: 'Amsterdam', protocol: 'WireGuard', pingMs: 108, publicIp: '136.244.104.35', loadPercent: 40 },
    ],
  },
  {
    code: 'CA',
    name: 'Canada',
    servers: [
      { id: 'ca-tor-1', countryCode: 'CA', countryName: 'Canada', name: 'Toronto · Standard', city: 'Toronto', protocol: 'WireGuard', pingMs: 142, publicIp: '149.248.55.18', loadPercent: 26 },
    ],
  },
  {
    code: 'FR',
    name: 'France',
    servers: [
      { id: 'fr-par-1', countryCode: 'FR', countryName: 'France', name: 'Paris · Core', city: 'Paris', protocol: 'HTTPS', pingMs: 115, publicIp: '108.61.209.77', loadPercent: 34 },
    ],
  },
  {
    code: 'AE',
    name: 'UAE',
    servers: [
      { id: 'ae-dxb-1', countryCode: 'AE', countryName: 'UAE', name: 'Dubai · VoIP', city: 'Dubai', protocol: 'UDP', pingMs: 74, publicIp: '185.217.116.42', loadPercent: 46 },
    ],
  },
  {
    code: 'BR',
    name: 'Brazil',
    servers: [
      { id: 'br-gru-1', countryCode: 'BR', countryName: 'Brazil', name: 'Sao Paulo · Core', city: 'Sao Paulo', protocol: 'WireGuard', pingMs: 215, publicIp: '216.238.112.64', loadPercent: 23 },
    ],
  },
  {
    code: 'SE',
    name: 'Sweden',
    servers: [
      { id: 'se-arn-1', countryCode: 'SE', countryName: 'Sweden', name: 'Stockholm · Secure', city: 'Stockholm', protocol: 'WireGuard', pingMs: 122, publicIp: '70.34.205.91', loadPercent: 19 },
    ],
  },
  {
    code: 'CH',
    name: 'Switzerland',
    servers: [
      { id: 'ch-zrh-1', countryCode: 'CH', countryName: 'Switzerland', name: 'Zurich · Vault', city: 'Zurich', protocol: 'HTTPS', pingMs: 117, publicIp: '194.26.212.109', loadPercent: 28 },
    ],
  },
];

export const ALL_SERVERS: VpnServer[] = COUNTRY_GROUPS.flatMap((g) => g.servers);

export const DNS_OPTIONS: DnsOption[] = [
  {
    id: 'automatic',
    label: 'Automatic',
    subtitle: 'VPN server DNS',
    address: 'Tunnel Resolver',
  },
  {
    id: 'cloudflare',
    label: 'Cloudflare',
    subtitle: 'Fast privacy-first DNS',
    address: '1.1.1.1',
  },
  {
    id: 'quad9',
    label: 'Quad9',
    subtitle: 'Malware-blocking resolver',
    address: '9.9.9.9',
  },
  {
    id: 'adguard',
    label: 'AdGuard DNS',
    subtitle: 'Ad & tracker filtering',
    address: '94.140.14.14',
  },
];

export const DEFAULT_SPLIT_APPS: SplitTunnelApp[] = [
  { id: 'app-1', packageName: 'com.google.android.youtube', name: 'YouTube', category: 'Media', bypassVpn: false },
  { id: 'app-2', packageName: 'com.android.chrome', name: 'Chrome', category: 'Browser', bypassVpn: false },
  { id: 'app-3', packageName: 'com.whatsapp', name: 'WhatsApp', category: 'Messaging', bypassVpn: false },
  { id: 'app-4', packageName: 'org.telegram.messenger', name: 'Telegram', category: 'Messaging', bypassVpn: false },
  { id: 'app-5', packageName: 'com.discord', name: 'Discord', category: 'Voice & Chat', bypassVpn: false },
  { id: 'app-6', packageName: 'com.spotify.music', name: 'Spotify', category: 'Audio', bypassVpn: false },
  { id: 'app-7', packageName: 'com.tencent.ig', name: 'PUBG Mobile', category: 'Gaming', bypassVpn: false },
  { id: 'app-8', packageName: 'com.mobile.banking', name: 'Local Banking', category: 'Finance', bypassVpn: false },
];
