import React from 'react';

export function RifahLogo({ className = 'h-8 w-auto', rounded = 'rounded-lg', showTagline = false }) {
  return (
    <span
      className={`inline-flex items-center bg-white px-2 py-1 ${rounded} border border-[#E8E1D5]/80 shadow-xs shrink-0 select-none ${
        showTagline ? 'px-3 py-1.5' : ''
      }`}
    >
      <img
        src="/rifah-logo.png"
        alt="Rifah Chamber Of Commerce And Industry — RPL"
        className={`${className} object-contain block`}
      />
    </span>
  );
}
