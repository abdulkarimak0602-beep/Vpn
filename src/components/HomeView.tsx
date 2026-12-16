import React from 'react';
import { ChevronRight, GitBranch, Power, Server, Shield } from 'lucide-react';
import { ConnectionStatus, DnsOption, SessionStats, VpnServer } from '../types/vpn';
import { formatBytes, formatDuration, formatRate } from '../utils/formatters';
import { CountryFlag } from './CountryFlag';

interface HomeViewProps {
  status: ConnectionStatus;
  server: VpnServer;
  stats: SessionStats;
  adBlocking: boolean;
  dns: DnsOption;
  bypassCount: number;
  onToggleConnection: () => void;
  onOpenLocations: () => void;
  onToggleAdBlocking: () => void;
  onOpenDnsSheet: () => void;
  onOpenSplitSheet: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  status,
  server,
  stats,
  adBlocking,
  dns,
  bypassCount,
  onToggleConnection,
  onOpenLocations,
  onToggleAdBlocking,
  onOpenDnsSheet,
  onOpenSplitSheet,
}) => {
  const isConnected = status === 'connected';
  const isConnecting = status === 'connecting';

  const statusHeadline = isConnected
    ? 'Connected'
    : isConnecting
      ? 'Connecting...'
      : 'Disconnected';

  const statusSubtitle = isConnected
    ? 'Your traffic is protected.'
    : isConnecting
      ? `Establishing encrypted tunnel to ${server.countryName}...`
      : 'Tap the button below to secure your traffic.';

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
      {/* Left column on desktop: Hero + Active Server */}
      <div className="space-y-4 lg:col-span-5">
        <section className="rounded-3xl border border-black/[0.07] bg-white p-7 text-center dark:border-white/[0.07] dark:bg-[#1C1D1B]">
          <h1
            className={`text-[30px] font-bold tracking-tight ${
              isConnected
                ? 'text-[#6D8F00] dark:text-[#CCFF00]'
                : isConnecting
                  ? 'text-amber-600 dark:text-amber-300'
                  : 'text-[#111211] dark:text-[#F4F5F3]'
            }`}
          >
            {statusHeadline}
          </h1>
          <p className="mt-1.5 text-sm text-[#5E635C] dark:text-[#9CA19A]">{statusSubtitle}</p>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={onToggleConnection}
              aria-label={isConnected ? 'Disconnect VPN' : 'Connect VPN'}
              aria-pressed={isConnected}
              className={`group relative flex h-40 w-40 items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#CCFF00]/50 active:scale-[0.97] ${
                isConnected
                  ? 'bg-[#CCFF00] text-[#111211] shadow-[0_12px_36px_rgba(204,255,0,0.22)] hover:brightness-95'
                  : isConnecting
                    ? 'bg-[#CCFF00]/75 text-[#111211] ring-4 ring-[#CCFF00]/30'
                    : 'border border-black/10 bg-[#ECEEE9] text-[#111211] hover:bg-[#E2E5DF] dark:border-white/10 dark:bg-[#262825] dark:text-[#F4F5F3] dark:hover:bg-[#2E312D]'
              }`}
            >
              <Power className="h-12 w-12 stroke-[2.1] transition-transform duration-200 group-hover:scale-105" />
            </button>
          </div>
        </section>

        {/* Server Switcher Row */}
        <button
          type="button"
          onClick={onOpenLocations}
          className="flex min-h-[72px] w-full items-center justify-between rounded-2xl border border-black/[0.07] bg-white px-5 py-4 text-left transition-colors hover:bg-[#FAFBF9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] dark:border-white/[0.07] dark:bg-[#1C1D1B] dark:hover:bg-[#222421]"
        >
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/[0.04] dark:bg-white/[0.05]">
              <CountryFlag code={server.countryCode} size={24} />
            </div>
            <div className="min-w-0">
              <div className="truncate text-[17px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                {server.countryName}
              </div>
              <div className="truncate text-[13px] text-[#5E635C] dark:text-[#9CA19A]">
                {server.name} · {server.protocol}
              </div>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 shrink-0 text-[#7A8078] dark:text-[#8E938C]" />
        </button>
      </div>

      {/* Right column on desktop: Session & VPN Controls */}
      <div className="space-y-5 lg:col-span-7">
        {/* Session Stats */}
        <section>
          <h2 className="mb-2.5 px-1 text-sm font-medium text-[#5E635C] dark:text-[#9CA19A]">
            Session
          </h2>
          <div className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:border-white/[0.07] dark:bg-[#1C1D1B]">
            <div className="grid grid-cols-2 divide-y divide-black/[0.06] dark:divide-white/[0.06]">
              {/* Download */}
              <div className="p-5">
                <div className="text-[13px] text-[#5E635C] dark:text-[#9CA19A]">Download</div>
                <div className="tabular-nums mt-1.5 text-[22px] font-semibold tracking-tight text-[#111211] dark:text-[#F4F5F3]">
                  {isConnected ? formatRate(stats.downloadRateBps) : '0 B/s'}
                </div>
                <div className="tabular-nums mt-1 text-xs text-[#6E736B] dark:text-[#8E938C]">
                  {formatBytes(stats.totalDownloadBytes)}
                </div>
              </div>

              {/* Upload */}
              <div className="p-5">
                <div className="text-[13px] text-[#5E635C] dark:text-[#9CA19A]">Upload</div>
                <div className="tabular-nums mt-1.5 text-[22px] font-semibold tracking-tight text-[#111211] dark:text-[#F4F5F3]">
                  {isConnected ? formatRate(stats.uploadRateBps) : '0 B/s'}
                </div>
                <div className="tabular-nums mt-1 text-xs text-[#6E736B] dark:text-[#8E938C]">
                  {formatBytes(stats.totalUploadBytes)}
                </div>
              </div>

              {/* Ping */}
              <div className="p-5">
                <div className="text-[13px] text-[#5E635C] dark:text-[#9CA19A]">Ping</div>
                <div className="tabular-nums mt-1.5 text-[22px] font-semibold tracking-tight text-[#111211] dark:text-[#F4F5F3]">
                  {isConnected ? `${stats.pingMs} ms` : '--'}
                </div>
                <div className="mt-1 text-xs text-[#6E736B] dark:text-[#8E938C]">
                  {server.protocol}
                </div>
              </div>

              {/* Duration */}
              <div className="p-5">
                <div className="text-[13px] text-[#5E635C] dark:text-[#9CA19A]">Duration</div>
                <div className="tabular-nums mt-1.5 text-[22px] font-semibold tracking-tight text-[#111211] dark:text-[#F4F5F3]">
                  {formatDuration(stats.durationSeconds)}
                </div>
                <div className="mt-1 text-xs text-[#6E736B] dark:text-[#8E938C]">
                  This session
                </div>
              </div>
            </div>

            {/* Public IP Row */}
            <div className="flex items-center justify-between border-t border-black/[0.06] px-5 py-4 dark:border-white/[0.06]">
              <span className="text-sm text-[#5E635C] dark:text-[#9CA19A]">Public IP</span>
              <span className="font-mono tabular-nums text-[15px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                {isConnected ? server.publicIp : 'Unmasked'}
              </span>
            </div>
          </div>
        </section>

        {/* VPN Controls */}
        <section>
          <h2 className="mb-2.5 px-1 text-sm font-medium text-[#5E635C] dark:text-[#9CA19A]">
            VPN Controls
          </h2>
          <div className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:divide-white/[0.06] dark:border-white/[0.07] dark:bg-[#1C1D1B]">
            {/* Ad Blocking */}
            <div className="flex min-h-[72px] items-center justify-between gap-4 px-5 py-4">
              <div className="flex min-w-0 items-center gap-4">
                <Shield className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                <div className="min-w-0">
                  <div className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    Ad Blocking
                  </div>
                  <div className="truncate text-[13px] text-[#5E635C] dark:text-[#9CA19A]">
                    {adBlocking ? 'Active · Ads & trackers blocked' : 'Off'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={adBlocking}
                aria-label="Toggle Ad Blocking"
                onClick={onToggleAdBlocking}
                className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] ${
                  adBlocking
                    ? 'border-[#CCFF00] bg-[#CCFF00]'
                    : 'border-black/15 bg-[#E6E8E3] dark:border-white/15 dark:bg-[#2B2D2A]'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full transition-transform ${
                    adBlocking
                      ? 'translate-x-7 bg-[#111211]'
                      : 'translate-x-1 bg-[#6E736B] dark:bg-[#9CA19A]'
                  }`}
                />
              </button>
            </div>

            {/* DNS */}
            <button
              type="button"
              onClick={onOpenDnsSheet}
              className="flex min-h-[72px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-black/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#CCFF00] dark:hover:bg-white/[0.02]"
            >
              <div className="flex min-w-0 items-center gap-4">
                <Server className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                <div className="min-w-0">
                  <div className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    DNS
                  </div>
                  <div className="truncate text-[13px] text-[#5E635C] dark:text-[#9CA19A]">
                    {dns.label} · {dns.subtitle}
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="text-sm text-[#5E635C] dark:text-[#9CA19A]">{dns.label}</span>
                <ChevronRight className="h-4 w-4 text-[#7A8078] dark:text-[#8E938C]" />
              </div>
            </button>

            {/* Split tunnelling */}
            <button
              type="button"
              onClick={onOpenSplitSheet}
              className="flex min-h-[72px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-black/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#CCFF00] dark:hover:bg-white/[0.02]"
            >
              <div className="flex min-w-0 items-center gap-4">
                <GitBranch className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                <div className="min-w-0">
                  <div className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    Split tunnelling
                  </div>
                  <div className="truncate text-[13px] text-[#5E635C] dark:text-[#9CA19A]">
                    {bypassCount === 0
                      ? 'All apps use the VPN'
                      : `${bypassCount} ${bypassCount === 1 ? 'app' : 'apps'} bypass VPN`}
                  </div>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="text-sm text-[#5E635C] dark:text-[#9CA19A]">
                  {bypassCount === 0 ? 'Off' : 'On'}
                </span>
                <ChevronRight className="h-4 w-4 text-[#7A8078] dark:text-[#8E938C]" />
              </div>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
