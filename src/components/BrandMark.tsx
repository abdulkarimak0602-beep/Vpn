import React from 'react';

export const BrandMark: React.FC<{ size?: number }> = ({ size = 34 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="shrink-0"
  >
    <rect width="64" height="64" rx="18" className="fill-[#131413] dark:fill-[#1C1D1B]" />
    <circle cx="32" cy="32" r="22" stroke="#2D302B" strokeWidth="2.5" />
    <path d="M22.5 22V42" stroke="#CCFF00" strokeWidth="4.4" strokeLinecap="round" />
    <path
      d="M33.5 22L24.5 32L34.5 42"
      stroke="#CCFF00"
      strokeWidth="4.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M41.5 25C44.3 27.9 45.4 32.1 44 36C42.6 39.9 39.2 42.6 35 43"
      stroke="#CCFF00"
      strokeWidth="3.6"
      strokeLinecap="round"
    />
    <circle cx="41.5" cy="22" r="2.5" fill="#CCFF00" />
  </svg>
);
