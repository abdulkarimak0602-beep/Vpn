import React from 'react';

interface CountryFlagProps {
  code: string;
  size?: number;
}

export const CountryFlag: React.FC<CountryFlagProps> = ({ code, size = 28 }) => {
  const renderFlagGraphic = () => {
    switch (code) {
      case 'BD':
        return (
          <>
            <rect width="36" height="24" fill="#006A4E" />
            <circle cx="16" cy="12" r="6.5" fill="#F42A41" />
          </>
        );
      case 'JP':
        return (
          <>
            <rect width="36" height="24" fill="#FFFFFF" />
            <circle cx="18" cy="12" r="6.5" fill="#BC002D" />
          </>
        );
      case 'SG':
        return (
          <>
            <rect width="36" height="12" fill="#EF3340" />
            <rect y="12" width="36" height="12" fill="#FFFFFF" />
            <circle cx="9.5" cy="6" r="3.6" fill="#FFFFFF" />
            <circle cx="11" cy="6" r="3.2" fill="#EF3340" />
          </>
        );
      case 'IN':
        return (
          <>
            <rect width="36" height="8" fill="#FF9933" />
            <rect y="8" width="36" height="8" fill="#FFFFFF" />
            <rect y="16" width="36" height="8" fill="#138808" />
            <circle cx="18" cy="12" r="2.8" fill="none" stroke="#000080" strokeWidth="1.2" />
          </>
        );
      case 'US':
        return (
          <>
            <rect width="36" height="24" fill="#B22234" />
            <rect y="3.5" width="36" height="3" fill="#FFFFFF" />
            <rect y="9.5" width="36" height="3" fill="#FFFFFF" />
            <rect y="15.5" width="36" height="3" fill="#FFFFFF" />
            <rect y="21.5" width="36" height="2.5" fill="#FFFFFF" />
            <rect width="16" height="13" fill="#3C3B6E" />
          </>
        );
      case 'GB':
        return (
          <>
            <rect width="36" height="24" fill="#012169" />
            <path d="M0 0L36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M0 0L36 24M36 0L0 24" stroke="#C8102E" strokeWidth="2" />
            <path d="M18 0V24M0 12H36" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M18 0V24M0 12H36" stroke="#C8102E" strokeWidth="3.5" />
          </>
        );
      case 'AU':
        return (
          <>
            <rect width="36" height="24" fill="#00008B" />
            <rect width="16" height="11" fill="#012169" />
            <path d="M8 0V11M0 5.5H16" stroke="#FFFFFF" strokeWidth="2.5" />
            <path d="M8 0V11M0 5.5H16" stroke="#C8102E" strokeWidth="1.4" />
            <circle cx="27" cy="7" r="1.4" fill="#FFFFFF" />
            <circle cx="29" cy="15" r="1.4" fill="#FFFFFF" />
            <circle cx="23" cy="12" r="1.2" fill="#FFFFFF" />
            <circle cx="8" cy="17.5" r="2" fill="#FFFFFF" />
          </>
        );
      case 'DE':
        return (
          <>
            <rect width="36" height="8" fill="#141414" />
            <rect y="8" width="36" height="8" fill="#DD0000" />
            <rect y="16" width="36" height="8" fill="#FFCE00" />
          </>
        );
      case 'KR':
        return (
          <>
            <rect width="36" height="24" fill="#FFFFFF" />
            <path d="M18 6A6 6 0 0 1 18 18A3 3 0 0 1 18 12A3 3 0 0 0 18 6Z" fill="#CD2E3A" />
            <path d="M18 18A6 6 0 0 1 18 6A3 3 0 0 1 18 12A3 3 0 0 0 18 18Z" fill="#0047A0" />
            <path d="M7 6L10 9M26 15L29 18M7 18L10 15M26 9L29 6" stroke="#111211" strokeWidth="1.6" />
          </>
        );
      case 'ES':
        return (
          <>
            <rect width="36" height="6" fill="#AA151B" />
            <rect y="6" width="36" height="12" fill="#F1BF00" />
            <rect y="18" width="36" height="6" fill="#AA151B" />
          </>
        );
      case 'NL':
        return (
          <>
            <rect width="36" height="8" fill="#AE1C28" />
            <rect y="8" width="36" height="8" fill="#FFFFFF" />
            <rect y="16" width="36" height="8" fill="#21468B" />
          </>
        );
      case 'CA':
        return (
          <>
            <rect width="9" height="24" fill="#FF0000" />
            <rect x="9" width="18" height="24" fill="#FFFFFF" />
            <rect x="27" width="9" height="24" fill="#FF0000" />
            <circle cx="18" cy="12" r="4.2" fill="#FF0000" />
          </>
        );
      case 'FR':
        return (
          <>
            <rect width="12" height="24" fill="#0055A4" />
            <rect x="12" width="12" height="24" fill="#FFFFFF" />
            <rect x="24" width="12" height="24" fill="#EF4135" />
          </>
        );
      case 'AE':
        return (
          <>
            <rect x="9" width="27" height="8" fill="#00732F" />
            <rect x="9" y="8" width="27" height="8" fill="#FFFFFF" />
            <rect x="9" y="16" width="27" height="8" fill="#141414" />
            <rect width="9" height="24" fill="#FF0000" />
          </>
        );
      case 'BR':
        return (
          <>
            <rect width="36" height="24" fill="#009C3B" />
            <polygon points="18,3 32,12 18,21 4,12" fill="#FFDF00" />
            <circle cx="18" cy="12" r="4.5" fill="#002776" />
          </>
        );
      case 'SE':
        return (
          <>
            <rect width="36" height="24" fill="#006AA7" />
            <rect x="10" width="4.5" height="24" fill="#FECC00" />
            <rect y="9.75" width="36" height="4.5" fill="#FECC00" />
          </>
        );
      case 'CH':
        return (
          <>
            <rect width="36" height="24" fill="#D52B1E" />
            <rect x="15.5" y="5" width="5" height="14" fill="#FFFFFF" />
            <rect x="11" y="9.5" width="14" height="5" fill="#FFFFFF" />
          </>
        );
      default:
        return <rect width="36" height="24" fill="#374151" />;
    }
  };

  return (
    <span
      className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-black/10 dark:border-white/10"
      style={{ width: size, height: Math.round(size * 0.68) }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 24" className="h-full w-full object-cover">
        {renderFlagGraphic()}
      </svg>
    </span>
  );
};
