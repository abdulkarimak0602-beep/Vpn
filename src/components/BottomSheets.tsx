import React, { useState } from 'react';
import { Check, Copy, Download, Lock, Server, Shield, Smartphone, X } from 'lucide-react';
import { DNS_OPTIONS } from '../data/servers';
import { DnsOption, SplitTunnelApp } from '../types/vpn';
import { GITHUB_BUILD_APK_YML } from '../utils/androidProjectExporter';

interface SheetWrapperProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

const SheetWrapper: React.FC<SheetWrapperProps> = ({ title, subtitle, onClose, children }) => (
  <div
    className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
    onClick={onClose}
    role="dialog"
    aria-modal="true"
  >
    <div
      className="w-full max-w-lg rounded-t-3xl border border-black/10 bg-white p-6 shadow-2xl sm:rounded-3xl dark:border-white/10 dark:bg-[#1C1D1B]"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-black/15 sm:hidden dark:bg-white/15" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-[#111211] dark:text-[#F4F5F3]">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-sm text-[#5E635C] dark:text-[#9CA19A]">{subtitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/5 text-[#5E635C] hover:bg-black/10 dark:bg-white/5 dark:text-[#9CA19A] dark:hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-5">{children}</div>
    </div>
  </div>
);

interface DnsSheetProps {
  selectedDnsId: string;
  onSelect: (option: DnsOption) => void;
  onClose: () => void;
}

export const DnsSheet: React.FC<DnsSheetProps> = ({ selectedDnsId, onSelect, onClose }) => (
  <SheetWrapper
    title="DNS Resolver"
    subtitle="Choose how domain lookups are resolved inside the tunnel"
    onClose={onClose}
  >
    <div className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.07] dark:divide-white/[0.06] dark:border-white/[0.07]">
      {DNS_OPTIONS.map((option) => {
        const active = option.id === selectedDnsId;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => {
              onSelect(option);
              onClose();
            }}
            className="flex min-h-[64px] w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
          >
            <div className="flex items-center gap-3.5">
              <Server className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
              <div>
                <div className="text-[15px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                  {option.label}
                </div>
                <div className="text-xs text-[#5E635C] dark:text-[#9CA19A]">
                  {option.subtitle} · {option.address}
                </div>
              </div>
            </div>
            {active && (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#CCFF00] text-[#111211]">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  </SheetWrapper>
);

interface SplitTunnelSheetProps {
  apps: SplitTunnelApp[];
  onToggleApp: (id: string) => void;
  onClose: () => void;
}

export const SplitTunnelSheet: React.FC<SplitTunnelSheetProps> = ({
  apps,
  onToggleApp,
  onClose,
}) => (
  <SheetWrapper
    title="Split tunnelling"
    subtitle="Select apps that bypass the encrypted VPN tunnel"
    onClose={onClose}
  >
    <div className="max-h-[55vh] divide-y divide-black/[0.06] overflow-y-auto rounded-2xl border border-black/[0.07] dark:divide-white/[0.06] dark:border-white/[0.07]">
      {apps.map((app) => (
        <div
          key={app.id}
          className="flex min-h-[60px] items-center justify-between gap-4 px-4 py-3"
        >
          <div className="min-w-0">
            <div className="truncate text-[15px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
              {app.name}
            </div>
            <div className="truncate text-xs text-[#5E635C] dark:text-[#9CA19A]">
              {app.category} · {app.packageName}
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={app.bypassVpn}
            aria-label={`Bypass VPN for ${app.name}`}
            onClick={() => onToggleApp(app.id)}
            className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors ${
              app.bypassVpn
                ? 'border-[#CCFF00] bg-[#CCFF00]'
                : 'border-black/15 bg-[#E6E8E3] dark:border-white/15 dark:bg-[#2B2D2A]'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full transition-transform ${
                app.bypassVpn
                  ? 'translate-x-6 bg-[#111211]'
                  : 'translate-x-1 bg-[#6E736B] dark:bg-[#9CA19A]'
              }`}
            />
          </button>
        </div>
      ))}
    </div>
  </SheetWrapper>
);

export const PrivacySheet: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <SheetWrapper
    title="Privacy & Protection"
    subtitle="How KR Connect protects your Android device"
    onClose={onClose}
  >
    <div className="space-y-4 text-sm text-[#5E635C] dark:text-[#B4B9B2]">
      <div className="flex items-start gap-3 rounded-2xl border border-black/[0.07] p-4 dark:border-white/[0.07]">
        <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#6D8F00] dark:text-[#CCFF00]" />
        <div>
          <div className="font-semibold text-[#111211] dark:text-[#F4F5F3]">
            Zero Tracking SDKs
          </div>
          <p className="mt-1 leading-relaxed">
            KR Connect contains no third-party analytics, ad-tech, or crash telemetry trackers.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-black/[0.07] p-4 dark:border-white/[0.07]">
        <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#6D8F00] dark:text-[#CCFF00]" />
        <div>
          <div className="font-semibold text-[#111211] dark:text-[#F4F5F3]">
            Android Always-on VPN & Kill Switch
          </div>
          <p className="mt-1 leading-relaxed">
            Open Android Settings → Network & internet → VPN → KR Connect and enable
            Always-on VPN and Block connections without VPN for strict system-level lockdown.
          </p>
        </div>
      </div>
    </div>
  </SheetWrapper>
);

export const IOSInstallSheet: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <SheetWrapper
    title="Install on iPhone or iPad"
    subtitle="Add KR Connect to your home screen"
    onClose={onClose}
  >
    <ol className="space-y-3 text-sm text-[#5E635C] dark:text-[#B4B9B2]">
      <li>1. Tap the Share button in Safari&apos;s toolbar.</li>
      <li>2. Scroll down and select Add to Home Screen.</li>
      <li>3. Tap Add to launch KR Connect as a standalone app.</li>
    </ol>
  </SheetWrapper>
);

interface AndroidInstallSheetProps {
  isInstallable: boolean;
  onInstallPWA: () => Promise<void>;
  onDownloadAndroidProject: () => Promise<void>;
  onClose: () => void;
}

export const AndroidInstallSheet: React.FC<AndroidInstallSheetProps> = ({
  isInstallable,
  onInstallPWA,
  onDownloadAndroidProject,
  onClose,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedYaml, setCopiedYaml] = useState(false);
  const appUrl =
    typeof window !== 'undefined' ? window.location.origin : '';

  const handleCopyUrl = async () => {
    if (!appUrl) return;
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Clipboard fallback not needed
    }
  };

  const handleCopyWorkflow = async () => {
    try {
      await navigator.clipboard.writeText(GITHUB_BUILD_APK_YML);
      setCopiedYaml(true);
      setTimeout(() => setCopiedYaml(false), 2500);
    } catch {
      // Clipboard fallback not needed
    }
  };

  return (
    <SheetWrapper
      title="Use KR Connect on Android"
      subtitle="Install directly from Chrome or build the APK on GitHub"
      onClose={onClose}
    >
      <div className="space-y-4 text-sm">
        <div className="space-y-3 rounded-2xl border border-black/[0.07] p-4 dark:border-white/[0.07]">
          <div className="flex items-center gap-2.5 font-semibold text-[#111211] dark:text-[#F4F5F3]">
            <Smartphone className="h-4 w-4 text-[#6D8F00] dark:text-[#CCFF00]" />
            <span>Install as Android WebAPK (Instant)</span>
          </div>

          {isInstallable ? (
            <button
              type="button"
              onClick={async () => {
                await onInstallPWA();
                onClose();
              }}
              className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#CCFF00] px-4 py-2 font-semibold text-[#111211] transition-all hover:brightness-95"
            >
              Install KR Connect Now
            </button>
          ) : (
            <>
              <ol className="space-y-1.5 text-xs leading-relaxed text-[#5E635C] dark:text-[#B4B9B2]">
                <li>1. Open this link in Google Chrome on your Android phone.</li>
                <li>2. Tap the browser menu (⋮) in the top-right corner.</li>
                <li>3. Select Add to home screen → Install to get the KR Connect launcher icon.</li>
              </ol>
              {appUrl && (
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs font-semibold text-[#111211] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-[#F4F5F3] dark:hover:bg-white/5"
                >
                  {copiedUrl ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedUrl ? 'App Link Copied' : 'Copy App Link for Chrome'}
                </button>
              )}
            </>
          )}
        </div>

        <div className="space-y-3 rounded-2xl border border-black/[0.07] p-4 dark:border-white/[0.07]">
          <div className="font-semibold text-[#111211] dark:text-[#F4F5F3]">
            Build .apk on GitHub Actions
          </div>
          <p className="text-xs leading-relaxed text-[#5E635C] dark:text-[#B4B9B2]">
            If GitHub Actions says &ldquo;Get started with GitHub Actions&rdquo;, tap{' '}
            <strong>set up a workflow yourself</strong>, paste the copied workflow YAML, and commit
            to build <strong>app-debug.apk</strong>.
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleCopyWorkflow}
              className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs font-semibold text-[#111211] transition-colors hover:bg-black/5 dark:border-white/15 dark:text-[#F4F5F3] dark:hover:bg-white/5"
            >
              {copiedYaml ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedYaml ? 'Workflow YAML Copied' : 'Copy Workflow YAML'}
            </button>
            <button
              type="button"
              onClick={onDownloadAndroidProject}
              className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#111211] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-[#CCFF00] dark:text-[#111211]"
            >
              <Download className="h-3.5 w-3.5" />
              Download ZIP
            </button>
          </div>
        </div>
      </div>
    </SheetWrapper>
  );
};
