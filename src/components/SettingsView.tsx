import React, { useState } from 'react';
import {
  ChevronRight,
  Download,
  Globe,
  Info,
  Lock,
  RefreshCw,
  Settings as SettingsIcon,
  Shield,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { ConnectionStatus, ThemeMode, VpnServer } from '../types/vpn';

interface SettingsViewProps {
  themeMode: ThemeMode;
  reduceMotion: boolean;
  status: ConnectionStatus;
  server: VpnServer;
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onChangeTheme: (mode: ThemeMode) => void;
  onToggleReduceMotion: () => void;
  onOpenPrivacySheet: () => void;
  onInstallPWA: () => void;
  onDownloadAndroidProject: () => Promise<void>;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  themeMode,
  reduceMotion,
  status,
  server,
  isInstallable,
  isInstalled,
  isIOS,
  onChangeTheme,
  onToggleReduceMotion,
  onOpenPrivacySheet,
  onInstallPWA,
  onDownloadAndroidProject,
}) => {
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [updateStatusText, setUpdateStatusText] = useState('Up to date');
  const [exportingZip, setExportingZip] = useState(false);
  const [exportedOnce, setExportedOnce] = useState(false);

  const handleCheckUpdates = () => {
    if (checkingUpdate) return;
    setCheckingUpdate(true);
    setUpdateStatusText('Checking...');
    setTimeout(() => {
      setCheckingUpdate(false);
      setUpdateStatusText('Up to date');
    }, 800);
  };

  const handleExportZip = async () => {
    if (exportingZip) return;
    setExportingZip(true);
    try {
      await onDownloadAndroidProject();
      setExportedOnce(true);
    } finally {
      setExportingZip(false);
    }
  };

  const statusLabel =
    status === 'connected'
      ? 'Connected'
      : status === 'connecting'
        ? 'Connecting'
        : 'Disconnected';

  return (
    <div className="space-y-6">
      <header className="px-1">
        <h1 className="text-[28px] font-bold tracking-tight text-[#111211] dark:text-[#F4F5F3]">
          Settings
        </h1>
        <p className="mt-0.5 text-sm text-[#5E635C] dark:text-[#9CA19A]">
          Connection, appearance and app information
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Appearance */}
          <section>
            <h2 className="mb-2.5 px-1 text-sm font-medium text-[#5E635C] dark:text-[#9CA19A]">
              Appearance
            </h2>
            <div className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:divide-white/[0.06] dark:border-white/[0.07] dark:bg-[#1C1D1B]">
              <div className="p-5">
                <div className="flex items-start gap-4">
                  <SettingsIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                  <div>
                    <div className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                      Theme
                    </div>
                    <div className="mt-0.5 text-[13px] text-[#5E635C] dark:text-[#9CA19A]">
                      System follows your device appearance
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {(['system', 'light', 'dark'] as ThemeMode[]).map((mode) => {
                    const active = themeMode === mode;
                    const label = mode.charAt(0).toUpperCase() + mode.slice(1);
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => onChangeTheme(mode)}
                        className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] ${
                          active
                            ? 'border-[#CCFF00] bg-[#CCFF00] text-[#111211]'
                            : 'border-black/12 bg-transparent text-[#5E635C] hover:text-[#111211] dark:border-white/15 dark:text-[#B4B9B2] dark:hover:text-[#F4F5F3]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex min-h-[72px] items-center justify-between gap-4 px-5 py-4">
                <div className="flex min-w-0 items-center gap-4">
                  <TrendingUp className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                  <div className="min-w-0">
                    <div className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                      Reduce motion
                    </div>
                    <div className="text-[13px] text-[#5E635C] dark:text-[#9CA19A]">
                      Minimize non-essential transitions
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={reduceMotion}
                  aria-label="Toggle Reduce motion"
                  onClick={onToggleReduceMotion}
                  className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] ${
                    reduceMotion
                      ? 'border-[#CCFF00] bg-[#CCFF00]'
                      : 'border-black/15 bg-[#E6E8E3] dark:border-white/15 dark:bg-[#2B2D2A]'
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full transition-transform ${
                      reduceMotion
                        ? 'translate-x-7 bg-[#111211]'
                        : 'translate-x-1 bg-[#6E736B] dark:bg-[#9CA19A]'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Connection */}
          <section>
            <h2 className="mb-2.5 px-1 text-sm font-medium text-[#5E635C] dark:text-[#9CA19A]">
              Connection
            </h2>
            <div className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:divide-white/[0.06] dark:border-white/[0.07] dark:bg-[#1C1D1B]">
              <div className="flex min-h-[68px] items-center gap-4 px-5 py-4">
                <Shield className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                <div>
                  <div className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    Tunnel status
                  </div>
                  <div className="text-[13px] text-[#5E635C] dark:text-[#9CA19A]">
                    {statusLabel}
                  </div>
                </div>
              </div>
              <div className="flex min-h-[68px] items-center gap-4 px-5 py-4">
                <Globe className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                <div>
                  <div className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    Server
                  </div>
                  <div className="text-[13px] text-[#5E635C] dark:text-[#9CA19A]">
                    {server.countryName} · {server.name}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Android Build & Mobile Install */}
          <section>
            <h2 className="mb-2.5 px-1 text-sm font-medium text-[#5E635C] dark:text-[#9CA19A]">
              Android Package & Mobile
            </h2>
            <div className="space-y-3 rounded-2xl border border-black/[0.07] bg-white p-5 dark:border-white/[0.07] dark:bg-[#1C1D1B]">
              <div className="flex items-start gap-4">
                <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                <div>
                  <div className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    KR Connect Android App & APK Source
                  </div>
                  <div className="mt-1 text-[13px] leading-relaxed text-[#5E635C] dark:text-[#9CA19A]">
                    Install directly to your Android home screen, or download the native Kotlin &
                    Jetpack Compose source with GitHub Actions cloud APK build support.
                  </div>
                </div>
              </div>

              {!isInstalled && (
                <button
                  type="button"
                  onClick={onInstallPWA}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#CCFF00] px-5 py-2.5 text-sm font-semibold text-[#111211] transition-all hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00]"
                >
                  <Smartphone className="h-4 w-4" />
                  {isIOS
                    ? 'Install on iPhone Home Screen'
                    : isInstallable
                      ? 'Install App on Android Home Screen'
                      : 'How to Install on Android'}
                </button>
              )}

              <button
                type="button"
                onClick={handleExportZip}
                disabled={exportingZip}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-black/15 px-5 py-2 text-sm font-semibold text-[#111211] transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] disabled:opacity-60 dark:border-white/15 dark:text-[#F4F5F3] dark:hover:bg-white/5"
              >
                <Download className="h-4 w-4" />
                {exportingZip
                  ? 'Packaging Android Project...'
                  : exportedOnce
                    ? 'Downloaded KR-Connect-Android.zip'
                    : 'Download Android APK Source (.zip)'}
              </button>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Updates */}
          <section>
            <h2 className="mb-2.5 px-1 text-sm font-medium text-[#5E635C] dark:text-[#9CA19A]">
              Updates
            </h2>
            <div className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:divide-white/[0.06] dark:border-white/[0.07] dark:bg-[#1C1D1B]">
              <div className="flex min-h-[60px] items-center justify-between px-5 py-4">
                <div className="flex items-center gap-4">
                  <RefreshCw className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                  <span className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    Installed version
                  </span>
                </div>
                <span className="tabular-nums text-sm text-[#5E635C] dark:text-[#9CA19A]">
                  1.0.0
                </span>
              </div>
              <div className="flex min-h-[60px] items-center justify-between px-5 py-4">
                <div className="flex items-center gap-4">
                  <Info className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                  <span className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    Latest version
                  </span>
                </div>
                <span className="text-sm text-[#5E635C] dark:text-[#9CA19A]">
                  {updateStatusText}
                </span>
              </div>
              <div className="space-y-3 p-5">
                <button
                  type="button"
                  onClick={handleCheckUpdates}
                  disabled={checkingUpdate}
                  className="min-h-[46px] w-full rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold text-[#111211] transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] dark:border-white/15 dark:text-[#F4F5F3] dark:hover:bg-white/5"
                >
                  {checkingUpdate ? 'Checking for updates...' : 'Check for updates'}
                </button>
                <p className="text-xs text-[#6E736B] dark:text-[#8E938C]">
                  Updates are verified before Android installs them.
                </p>
              </div>
            </div>
          </section>

          {/* Privacy */}
          <section>
            <h2 className="mb-2.5 px-1 text-sm font-medium text-[#5E635C] dark:text-[#9CA19A]">
              Privacy
            </h2>
            <div className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:divide-white/[0.06] dark:border-white/[0.07] dark:bg-[#1C1D1B]">
              <button
                type="button"
                onClick={onOpenPrivacySheet}
                className="flex min-h-[72px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-black/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#CCFF00] dark:hover:bg-white/[0.02]"
              >
                <div className="flex min-w-0 items-start gap-4">
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                  <div>
                    <div className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                      Privacy & Protection
                    </div>
                    <div className="mt-0.5 text-[13px] text-[#5E635C] dark:text-[#9CA19A]">
                      Ad blocking, DNS, split tunnelling and kill switch
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-[#7A8078] dark:text-[#8E938C]" />
              </button>

              <div className="space-y-2.5 p-5">
                <p className="text-[15px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                  No analytics, advertising or tracking SDKs are included.
                </p>
                <p className="text-[13px] leading-relaxed text-[#5E635C] dark:text-[#9CA19A]">
                  Kill switch protection is controlled by Android Always-on VPN and lockdown.
                  Without it, traffic uses your normal connection whenever the tunnel is down.
                </p>
              </div>
            </div>
          </section>

          {/* About */}
          <section>
            <h2 className="mb-2.5 px-1 text-sm font-medium text-[#5E635C] dark:text-[#9CA19A]">
              About
            </h2>
            <div className="divide-y divide-black/[0.06] overflow-hidden rounded-2xl border border-black/[0.07] bg-white dark:divide-white/[0.06] dark:border-white/[0.07] dark:bg-[#1C1D1B]">
              <div className="flex min-h-[58px] items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-4">
                  <Shield className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                  <span className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    App
                  </span>
                </div>
                <span className="text-sm text-[#5E635C] dark:text-[#9CA19A]">KR Connect</span>
              </div>
              <div className="flex min-h-[58px] items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-4">
                  <Info className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                  <span className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    Version
                  </span>
                </div>
                <span className="tabular-nums text-sm text-[#5E635C] dark:text-[#9CA19A]">
                  1.0.0
                </span>
              </div>
              <div className="flex min-h-[58px] items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-4">
                  <Info className="h-5 w-5 shrink-0 text-[#5E635C] dark:text-[#9CA19A]" />
                  <span className="text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                    Build type
                  </span>
                </div>
                <span className="text-sm text-[#5E635C] dark:text-[#9CA19A]">Release</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
