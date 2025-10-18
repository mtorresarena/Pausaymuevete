import React from 'react';

export const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: 'none' }}>
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>
);

export const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: 'none' }}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
);

export const ContrastIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: 'none' }}>
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 18a6 6 0 0 0 0-12v12z"></path>
  </svg>
);

export const Volume2Icon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: 'none' }}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
  </svg>
);

export const VolumeXIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: 'none' }}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <line x1="23" y1="9" x2="17" y2="15"></line>
    <line x1="17" y1="9" x2="23" y2="15"></line>
  </svg>
);

export const GripVerticalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="12" r="1" />
    <circle cx="9" cy="5" r="1" />
    <circle cx="9" cy="19" r="1" />
    <circle cx="15" cy="12" r="1" />
    <circle cx="15" cy="5" r="1" />
    <circle cx="15" cy="19" r="1" />
  </svg>
);

// New, more illustrative exercise icons that clearly depict the action.
const SquatIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 8.5 9 12l-3.5 3.5"/><path d="m12 15-3-3 3-3"/><path d="M18 10h-2V6h-4v4H8v4h4v4h4v-4h2z"/></svg>;
const PushupIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 14 3-2 3 2"/><path d="M16 12 19 10l3 2"/><circle cx="12" cy="5" r="1"/><path d="M10 9a2 2 0 0 1 4 0v5a2 2 0 0 1-4 0v-5Z"/><path d="M10 14v6"/><path d="M14 14v6"/><path d="M4 16h16"/></svg>;
const PlankIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1"/><path d="M7 20h10"/><path d="M18 14H6v-4h12v4Z"/><path d="m14 14-2-4-2 4"/><path d="M4 14v-2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/></svg>;
const StretchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="4" r="1"/><path d="M16.5 16.5 12 22l-4.5-5.5"/><path d="M12 2v10"/><path d="M8.5 2h7"/><path d="M12 8a5 5 0 0 0-5 5H3.5a8.5 8.5 0 1 1 17 0H17a5 5 0 0 0-5-5z"/></svg>;
const RotateCwIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="4" r="1"/><path d="M10 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0"/><path d="M12 12v8"/><path d="M12 2v1"/><path d="m18.4 6.6-.7.7"/><path d="m6.3 7.3-.7-.7"/><path d="M12 12a4.2 4.2 0 0 0 4-4H8a4.2 4.2 0 0 0 4 4z"/></svg>;
const HeelLiftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 17a5 5 0 0 0 10 0"/><path d="m14 17-1-5-1 5"/><path d="m10 17-1-5-1 5"/><path d="M5 22h14"/><circle cx="12" cy="5" r="1"/><path d="M12 8v4"/><path d="M10 12h4"/></svg>;
const WindIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1" /><path d="M12 8v14" /><path d="m16 20-4-4-4 4" /><path d="M12 11h7.5" /><path d="M4.5 11H12" /><path d="m7 14-3 3" /><path d="m17 14 3 3" /></svg>;
const HandIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h2.79a2 2 0 0 0 1.95-1.5Z"/></svg>;

export const exerciseIcons: { [key: string]: React.ReactElement } = {
  squat: <SquatIcon />,
  pushup: <PushupIcon />,
  plank: <PlankIcon />,
  stretch: <StretchIcon />,
  rotateCw: <RotateCwIcon />,
  hand: <HandIcon />,
  wind: <WindIcon />,
  heelLift: <HeelLiftIcon />,
};

export const renderIcon = (iconName: string): React.ReactElement => {
  return exerciseIcons[iconName] || <SquatIcon />;
};