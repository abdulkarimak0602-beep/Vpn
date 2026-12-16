import { useEffect, useMemo, useState } from 'react';
import { Download, Globe, Home, Settings, WifiOff } from 'lucide-react';
import {
  AndroidInstallSheet,
  DnsSheet,
  IOSInstallSheet,
  PrivacySheet,
  SplitTunnelSheet,
} from './components/BottomSheets';
import { BrandMark } from './components/BrandMark';
import { HomeView } from './components/HomeView';
import { LocationsView } from './components/LocationsView';
import { SettingsView } from './components/SettingsView';
import { ALL_SERVERS, DEFAULT_SPLIT_APPS, DNS_OPTIONS } from './data/servers';
import { usePWAInstall } from './hooks/usePWAInstall';
import {
  ActiveTab,
  ConnectionStatus,
  DnsOption,
  SessionStats,
  SplitTunnelApp,
  ThemeMode,
  VpnServer,
} from './types/vpn';
import { downloadAndroidStudioProjectZip } from './utils/androidProjectExporter';

const STORAGE_KEY = 'kr_connect_prefs_v1';

interface StoredPrefs {
  themeMode: ThemeMode;
  reduceMotion: boolean;
  selectedServerId: string;
  adBlocking: boolean;
  dnsId: string;
  bypassIds: string[];
}

function loadPrefs(): StoredPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as StoredPrefs;
    }
  } catch {
    // Ignore storage parse failures
  }
  return {
    themeMode: 'dark',
    reduceMotion: false,
    selectedServerId: 'bd-dhk-1',
    adBlocking: false,
    dnsId: 'automatic',
    bypassIds: [],
  };
}

export default function App() {
  const initial = useMemo(() => loadPrefs(), []);

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [status, setStatus] = useState<ConnectionStatus>('connected');
  const [themeMode, setThemeMode] = useState<ThemeMode>(initial.themeMode);
  const [reduceMotion, setReduceMotion] = useState<boolean>(initial.reduceMotion);
  const [selectedServerId, setSelectedServerId] = useState<string>(initial.selectedServerId);
  const [adBlocking, setAdBlocking] = useState<boolean>(initial.adBlocking);
  const [dnsId, setDnsId] = useState<string>(initial.dnsId);
  const [splitApps, setSplitApps] = useState<SplitTunnelApp[]>(() =>
    DEFAULT_SPLIT_APPS.map((app) => ({
      ...app,
      bypassVpn: initial.bypassIds.includes(app.id),
    }))
  );

  const [activeSheet, setActiveSheet] = useState<
    null | 'dns' | 'split' | 'privacy' | 'ios-install' | 'android-install'
  >(null);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const selectedServer: VpnServer = useMemo(
    () => ALL_SERVERS.find((s) => s.id === selectedServerId) ?? ALL_SERVERS[0],
    [selectedServerId]
  );

  const selectedDns: DnsOption = useMemo(
    () => DNS_OPTIONS.find((d) => d.id === dnsId) ?? DNS_OPTIONS[0],
    [dnsId]
  );

  const bypassCount = useMemo(
    () => splitApps.filter((a) => a.bypassVpn).length,
    [splitApps]
  );

  const [stats, setStats] = useState<SessionStats>(() => ({
    downloadRateBps: 1126,
    uploadRateBps: 586,
    totalDownloadBytes: 3.3 * 1024 * 1024 * 1024,
    totalUploadBytes: 179 * 1024 * 1024,
    pingMs: selectedServer.pingMs,
    durationSeconds: 8,
  }));

  // Persist preferences
  useEffect(() => {
    try {
      const payload: StoredPrefs = {
        themeMode,
        reduceMotion,
        selectedServerId,
        adBlocking,
        dnsId,
        bypassIds: splitApps.filter((a) => a.bypassVpn).map((a) => a.id),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }
  }, [themeMode, reduceMotion, selectedServerId, adBlocking, dnsId, splitApps]);

  // Apply theme mode & reduce motion to document root
  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const useDark =
        themeMode === 'dark' || (themeMode === 'system' && media.matches);
      root.classList.toggle('dark', useDark);
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', useDark ? '#111211' : '#F5F6F4');
      }
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [themeMode]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion);
  }, [reduceMotion]);

  // Monitor browser online/offline state
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  // Live session stats ticker when connected
  useEffect(() => {
    if (status !== 'connected') {
      return;
    }

    const timer = window.setInterval(() => {
      setStats((prev) => {
        const downDelta = Math.round(180 + Math.random() * 2400);
        const upDelta = Math.round(110 + Math.random() * 1450);
        const jitter = Math.round((Math.random() - 0.5) * 8);
        return {
          downloadRateBps: downDelta,
          uploadRateBps: upDelta,
          totalDownloadBytes: prev.totalDownloadBytes + downDelta,
          totalUploadBytes: prev.totalUploadBytes + upDelta,
          pingMs: Math.max(18, selectedServer.pingMs + jitter),
          durationSeconds: prev.durationSeconds + 1,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [status, selectedServer.pingMs]);

  const handleToggleConnection = () => {
    if (status === 'connected' || status === 'connecting') {
      setStatus('disconnected');
      setStats((prev) => ({
        ...prev,
        downloadRateBps: 0,
        uploadRateBps: 0,
        durationSeconds: 0,
      }));
      return;
    }

    setStatus('connecting');
    window.setTimeout(() => {
      setStatus('connected');
      setStats((prev) => ({
        ...prev,
        pingMs: selectedServer.pingMs,
        durationSeconds: 1,
        downloadRateBps: 1180,
        uploadRateBps: 620,
      }));
    }, 450);
  };

  const handleSelectServer = (srv: VpnServer) => {
    setSelectedServerId(srv.id);
    setStatus('connecting');
    setActiveTab('home');
    window.setTimeout(() => {
      setStatus('connected');
      setStats((prev) => ({
        ...prev,
        pingMs: srv.pingMs,
        durationSeconds: 1,
        downloadRateBps: 1420,
        uploadRateBps: 740,
      }));
    }, 450);
  };

  const handleToggleSplitApp = (id: string) => {
    setSplitApps((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, bypassVpn: !app.bypassVpn } : app
      )
    );
  };

  const handleInstallAction = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setActiveSheet('ios-install');
    } else {
      setActiveSheet('android-install');
    }
  };

  const navItems: { id: ActiveTab; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'locations', label: 'Locations', icon: Globe },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F5F6F4] text-[#111211] transition-colors dark:bg-[#111211] dark:text-[#F4F5F3]">
      {/* Desktop Layout Shell */}
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col lg:flex-row lg:gap-8 lg:px-6 lg:py-8">
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-3 px-2">
              <BrandMark size={36} />
              <span className="text-lg font-bold tracking-tight whitespace-nowrap">
                KR Connect
              </span>
            </div>

            <nav className="space-y-1.5" aria-label="Primary navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex min-h-[46px] w-full items-center gap-3.5 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] ${
                      active
                        ? 'bg-[#CCFF00] text-[#111211]'
                        : 'text-[#5E635C] hover:bg-black/[0.04] hover:text-[#111211] dark:text-[#9CA19A] dark:hover:bg-white/[0.05] dark:hover:text-[#F4F5F3]'
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 rounded-2xl border border-black/[0.07] bg-white p-4 dark:border-white/[0.07] dark:bg-[#1C1D1B]">
            <div className="text-xs font-medium text-[#5E635C] dark:text-[#9CA19A]">
              Android APK Source
            </div>
            <p className="text-xs leading-relaxed text-[#5E635C] dark:text-[#9CA19A]">
              Export the Kotlin & Jetpack Compose project to compile your signed Android APK.
            </p>
            <button
              type="button"
              onClick={downloadAndroidStudioProjectZip}
              className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#111211] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-[#CCFF00] dark:text-[#111211]"
            >
              <Download className="h-3.5 w-3.5" />
              Export Android (.zip)
            </button>
          </div>
        </aside>

        {/* Main Scrollable Content */}
        <div className="flex-1 px-4 pt-4 pb-28 sm:px-6 lg:px-0 lg:pt-0 lg:pb-8">
          {/* Mobile Header */}
          <header className="mb-5 flex items-center justify-between gap-4 px-1 lg:hidden">
            <div className="flex items-center gap-3">
              <BrandMark size={34} />
              <span className="text-[19px] font-semibold tracking-tight whitespace-nowrap text-[#111211] dark:text-[#F4F5F3]">
                KR Connect
              </span>
            </div>

            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallAction}
                className="min-h-[40px] rounded-full bg-[#CCFF00] px-4 py-1.5 text-xs font-semibold whitespace-nowrap text-[#111211] transition-all hover:brightness-95"
              >
                Install App
              </button>
            )}
          </header>

          <main>
            {activeTab === 'home' && (
              <HomeView
                status={status}
                server={selectedServer}
                stats={stats}
                adBlocking={adBlocking}
                dns={selectedDns}
                bypassCount={bypassCount}
                onToggleConnection={handleToggleConnection}
                onOpenLocations={() => setActiveTab('locations')}
                onToggleAdBlocking={() => setAdBlocking((v) => !v)}
                onOpenDnsSheet={() => setActiveSheet('dns')}
                onOpenSplitSheet={() => setActiveSheet('split')}
              />
            )}

            {activeTab === 'locations' && (
              <LocationsView
                selectedServer={selectedServer}
                status={status}
                onSelectServer={handleSelectServer}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                themeMode={themeMode}
                reduceMotion={reduceMotion}
                status={status}
                server={selectedServer}
                isInstallable={isInstallable}
                isInstalled={isInstalled}
                isIOS={isIOS}
                onChangeTheme={setThemeMode}
                onToggleReduceMotion={() => setReduceMotion((v) => !v)}
                onOpenPrivacySheet={() => setActiveSheet('privacy')}
                onInstallPWA={handleInstallAction}
                onDownloadAndroidProject={downloadAndroidStudioProjectZip}
              />
            )}
          </main>
        </div>
      </div>

      {/* Mobile Floating Capsule Bottom Navigation (matches reference screenshot) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-5 pb-safe lg:hidden">
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto flex items-center gap-3 rounded-full border border-black/[0.08] bg-white/95 px-4 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.16)] backdrop-blur-md dark:border-white/[0.08] dark:bg-[#1C1D1B]/95 dark:shadow-[0_12px_36px_rgba(0,0,0,0.55)]"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className="flex min-h-[44px] min-w-[74px] flex-col items-center justify-center gap-0.5 rounded-2xl px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00]"
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                    active
                      ? 'bg-[#CCFF00] text-[#111211]'
                      : 'bg-transparent text-[#6E736B] dark:text-[#8E938C]'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px] stroke-[2.1]" />
                </span>
                <span
                  className={`text-[11px] font-medium whitespace-nowrap ${
                    active
                      ? 'text-[#6D8F00] dark:text-[#CCFF00]'
                      : 'text-[#5E635C] dark:text-[#9CA19A]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Offline Indicator */}
      {!isOnline && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-[#111211] shadow-lg">
          <WifiOff className="h-3.5 w-3.5" />
          Offline Mode
        </div>
      )}

      {/* Modal Sheets */}
      {activeSheet === 'dns' && (
        <DnsSheet
          selectedDnsId={dnsId}
          onSelect={(opt) => setDnsId(opt.id)}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'split' && (
        <SplitTunnelSheet
          apps={splitApps}
          onToggleApp={handleToggleSplitApp}
          onClose={() => setActiveSheet(null)}
        />
      )}

      {activeSheet === 'privacy' && (
        <PrivacySheet onClose={() => setActiveSheet(null)} />
      )}

      {activeSheet === 'ios-install' && (
        <IOSInstallSheet onClose={() => setActiveSheet(null)} />
      )}

      {activeSheet === 'android-install' && (
        <AndroidInstallSheet
          isInstallable={isInstallable}
          onInstallPWA={async () => {
            await install();
          }}
          onDownloadAndroidProject={downloadAndroidStudioProjectZip}
          onClose={() => setActiveSheet(null)}
        />
      )}
    </div>
  );
}
