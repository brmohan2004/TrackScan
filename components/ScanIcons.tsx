import React from 'react';
import { SvgXml } from 'react-native-svg';

// Simple SVG icons as strings - these would normally be loaded from your SVG files
const batteryIconSvg = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="3" y="7" width="16" height="10" rx="2" stroke="white" stroke-width="2"/>
  <rect x="5" y="9" width="8" height="6" fill="white"/>
  <rect x="21" y="10" width="2" height="4" rx="1" fill="white"/>
</svg>
`;

const speedIconSvg = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="12" cy="12" r="9" stroke="white" stroke-width="2"/>
  <path d="M12 6v6l4 2" stroke="white" stroke-width="2" stroke-linecap="round"/>
</svg>
`;

const scanIconSvg = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M3 7V5a2 2 0 0 1 2-2h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <path d="M17 3h2a2 2 0 0 1 2 2v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <path d="M7 12h10" stroke="currentColor" stroke-width="2"/>
</svg>
`;

interface IconProps {
  width?: number;
  height?: number;
  color?: string;
}

export const BatteryIcon = ({ width = 24, height = 24 }: IconProps) => (
  <SvgXml xml={batteryIconSvg} width={width} height={height} />
);

export const SpeedIcon = ({ width = 24, height = 24 }: IconProps) => (
  <SvgXml xml={speedIconSvg} width={width} height={height} />
);

export const ScanIcon = ({ width = 24, height = 24, color = 'currentColor' }: IconProps) => (
  <SvgXml xml={scanIconSvg.replace('currentColor', color || 'currentColor')} width={width} height={height} />
);