import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import { COUNTRY_GROUPS } from '../data/servers';
import { ConnectionStatus, VpnServer } from '../types/vpn';
import { CountryFlag } from './CountryFlag';

interface LocationsViewProps {
  selectedServer: VpnServer;
  status: ConnectionStatus;
  onSelectServer: (server: VpnServer) => void;
}

export const LocationsView: React.FC<LocationsViewProps> = ({
  selectedServer,
  status,
  onSelectServer,
}) => {
  const [search, setSearch] = useState('');
  const [expandedCountry, setExpandedCountry] = useState<string | null>(selectedServer.countryCode);

  const totalServers = useMemo(
    () => COUNTRY_GROUPS.reduce((sum, g) => sum + g.servers.length, 0),
    []
  );

  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return COUNTRY_GROUPS;
    return COUNTRY_GROUPS.filter(
      (group) =>
        group.name.toLowerCase().includes(q) ||
        group.servers.some(
          (s) => s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q)
        )
    );
  }, [search]);

  return (
    <div className="space-y-4">
      <header className="px-1">
        <h1 className="text-[28px] font-bold tracking-tight text-[#111211] dark:text-[#F4F5F3]">
          Locations
        </h1>
        <p className="mt-0.5 text-sm text-[#5E635C] dark:text-[#9CA19A]">
          {COUNTRY_GROUPS.length} countries · {totalServers} servers
        </p>
      </header>

      <div className="overflow-hidden rounded-3xl border border-black/[0.07] bg-white dark:border-white/[0.07] dark:bg-[#1C1D1B]">
        {/* Search Input */}
        <div className="border-b border-black/[0.06] p-4 dark:border-white/[0.06]">
          <div className="flex min-h-[48px] items-center gap-3 rounded-2xl border border-black/[0.08] bg-[#F7F8F6] px-4 dark:border-white/[0.08] dark:bg-[#171816]">
            <Search className="h-4 w-4 shrink-0 text-[#6E736B] dark:text-[#8E938C]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search countries"
              aria-label="Search countries"
              className="w-full bg-transparent text-[15px] text-[#111211] placeholder-[#6E736B] focus:outline-none dark:text-[#F4F5F3] dark:placeholder-[#8E938C]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#6E736B] hover:bg-black/5 dark:text-[#8E938C] dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Country List */}
        {filteredCountries.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-[#111211] dark:text-[#F4F5F3]">
              No matching locations
            </p>
            <p className="mt-1 text-xs text-[#5E635C] dark:text-[#9CA19A]">
              Try searching for another country or city name.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-black/[0.06] dark:divide-white/[0.06]">
            {filteredCountries.map((group) => {
              const isExpanded = expandedCountry === group.code;
              return (
                <div key={group.code}>
                  <button
                    type="button"
                    onClick={() => setExpandedCountry(isExpanded ? null : group.code)}
                    aria-expanded={isExpanded}
                    className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-black/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#CCFF00] dark:hover:bg-white/[0.02]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/[0.04] dark:bg-white/[0.05]">
                        <CountryFlag code={group.code} size={22} />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-[16px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                          {group.name}
                        </div>
                        <div className="text-[13px] text-[#5E635C] dark:text-[#9CA19A]">
                          {group.servers.length}{' '}
                          {group.servers.length === 1 ? 'server' : 'servers'}
                        </div>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="h-5 w-5 shrink-0 text-[#6E736B] dark:text-[#8E938C]" />
                    ) : (
                      <ChevronRight className="h-5 w-5 shrink-0 text-[#6E736B] dark:text-[#8E938C]" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="divide-y divide-black/[0.05] border-t border-black/[0.05] bg-[#FAFBFA] dark:divide-white/[0.05] dark:border-white/[0.05] dark:bg-[#171816]">
                      {group.servers.map((srv) => {
                        const isSelected = srv.id === selectedServer.id;
                        const isLiveConnected = isSelected && status === 'connected';
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => onSelectServer(srv)}
                            className="flex min-h-[64px] w-full items-center justify-between gap-4 py-3.5 pr-5 pl-12 text-left transition-colors hover:bg-black/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#CCFF00] dark:hover:bg-white/[0.03]"
                          >
                            <div className="flex min-w-0 items-center gap-3.5">
                              <CountryFlag code={srv.countryCode} size={20} />
                              <div className="min-w-0">
                                <div className="truncate text-[15px] font-semibold text-[#111211] dark:text-[#F4F5F3]">
                                  {srv.name}
                                </div>
                                <div
                                  className={`truncate text-[13px] ${
                                    isLiveConnected
                                      ? 'font-medium text-[#6D8F00] dark:text-[#CCFF00]'
                                      : 'text-[#5E635C] dark:text-[#9CA19A]'
                                  }`}
                                >
                                  {srv.protocol} · {srv.countryName} ·{' '}
                                  {isLiveConnected ? 'Connected' : `${srv.pingMs} ms`}
                                </div>
                              </div>
                            </div>

                            {/* Electric Lime Radio Indicator */}
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                                isSelected
                                  ? 'border-[#7EA800] dark:border-[#CCFF00]'
                                  : 'border-black/20 dark:border-white/25'
                              }`}
                            >
                              {isSelected && (
                                <span className="h-3 w-3 rounded-full bg-[#7EA800] dark:bg-[#CCFF00]" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
