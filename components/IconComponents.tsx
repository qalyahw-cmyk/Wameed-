import React from 'react';

export const HomeIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path></svg>
);

export const NetworkIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"></path></svg>
);

export const ChatIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"></path></svg>
);

export const NotificationIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"></path></svg>
);

export const LightbulbIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"></path></svg>
);

export const SparklesIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.25a.75.75 0 01.75.75v3a.75.75 0 01-1.5 0v-3a.75.75 0 01.75-.75zM18.692 6.31a.75.75 0 01.53 1.28l-2.12 2.12a.75.75 0 01-1.06-1.06l2.12-2.12a.75.75 0 01.53-.22zM21 12a.75.75 0 01-.75.75h-3a.75.75 0 010-1.5h3a.75.75 0 01.75.75zM18.692 17.69a.75.75 0 01-1.06.02l-2.12-2.12a.75.75 0 111.06-1.06l2.12 2.12a.75.75 0 010 1.06zM12 18.75a.75.75 0 01-.75.75v3a.75.75 0 011.5 0v-3a.75.75 0 01-.75-.75zM5.31 17.69a.75.75 0 010-1.06l2.12-2.12a.75.75 0 011.06 1.06l-2.12 2.12a.75.75 0 01-1.06 0zM3 12a.75.75 0 01.75-.75h3a.75.75 0 010 1.5h-3A.75.75 0 013 12zM5.31 6.31a.75.75 0 011.06-.02l2.12 2.12a.75.75 0 11-1.06 1.06L5.31 7.37a.75.75 0 010-1.06z"></path></svg>
);

export const SendIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path></svg>
);

export const TrainingIcon = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 8.48L5.53 8 12 4.52 18.47 8 12 11.48zM12 13.5l-11-6v2.5l11 6 11-6V7.5l-11 6z"></path></svg>
);

export const SpinnerIcon = ({ className }: { className?: string }) => (
  <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export const WameedLogoIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 68 68" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="wameed-red-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F44336"/>
        <stop offset="100%" stopColor="#C62828"/>
      </linearGradient>
      <filter id="subtle-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="blur"/>
        <feFlood floodColor="#F44336" floodOpacity="0.7" result="flood"/>
        <feComposite in="flood" in2="blur" operator="in" result="glow"/>
        <feMerge>
          <feMergeNode in="glow"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <g filter="url(#subtle-glow)" fill="url(#wameed-red-grad)" stroke="#B71C1C" strokeWidth=".5">
      <path d="M 34.2,42.5 C 34.2,42.5 31.6,42.4 31,42.4 C 28.5,42.2 26.3,41.2 24.5,39.5 C 22.7,37.8 21.7,35.7 21.5,33.2 C 21.4,31.7 21.5,29.9 22.2,28.4 C 22.8,26.9 23.9,25.6 25.3,24.7 C 24.3,23.6 23.6,22.2 23.2,20.7 C 22.9,19.2 23,17.5 23.7,16 C 24.3,14.5 25.4,13.2 26.8,12.3 C 28.2,11.4 29.9,10.9 31.6,10.9 C 33.3,10.9 35,11.4 36.4,12.3 C 37.8,13.2 38.9,14.5 39.5,16 C 40.2,17.5 40.3,19.2 40,20.7 C 39.6,22.2 38.9,23.6 37.9,24.7 C 39.3,25.6 40.4,26.9 41,28.4 C 41.7,29.9 41.8,31.7 41.7,33.2 C 41.5,35.7 40.5,37.8 38.7,39.5 C 36.9,41.2 34.7,42.2 32.2,42.4 C 31.6,42.4 34.2,42.5 34.2,42.5 M 48.7,48.6 C 43.1,51.3 37.3,53.2 31.3,54 C 42.1,56.7 53.3,58.5 64.9,59.3 C 60.1,49.2 54.8,49.1 48.7,48.6 M 25.5,48.6 C 20.3,47.8 14.8,47.2 9,47.1 C 12,52.2 16.7,56.2 22.8,58.3 C 25.9,54.7 28.1,50.7 29.5,46.3 C 28.2,47.2 26.8,47.9 25.5,48.6 M 34,10.1 C 34.1,4.4 34.1,0.5 34.1,0.5 C 34.1,0.5 34,4.4 34,10.1 M 48.7,25.8 C 54.3,23.1 60.1,20.3 65.5,16.6 C 59.8,20.1 54.1,23.1 48.7,25.8 M 18.5,25.8 C 13,23.1 7.2,20.3 1.8,16.6 C 7.5,20.1 13.2,23.1 18.5,25.8 M 34,43.4 C 26,46.3 17,50.7 9.3,56.7 C 17.5,50.6 26.2,46.3 34,43.4 M 34,43.4 C 42,46.3 51,50.7 58.7,56.7 C 50.5,50.6 41.8,46.3 34,43.4"/>
      {/* Center shine */}
      <path d="M 36.6,28.1 C 36.6,28.1 36.4,28.3 36.4,28.4 C 36.3,28.7 36.1,29.1 35.8,29.3 C 35.3,29.8 34.7,30.1 34,30.1 C 33.3,30.1 32.7,29.8 32.2,29.3 C 31.9,29.1 31.7,28.7 31.6,28.4 C 31.6,28.3 31.4,28.1 31.4,28.1 C 31.1,27.5 30.9,26.7 31,26 C 31.1,25.2 31.4,24.6 31.9,24.1 C 32.4,23.6 33.1,23.3 33.9,23.3 C 34.6,23.3 35.3,23.6 35.8,24.1 C 36.3,24.6 36.7,25.2 36.7,26 C 36.8,26.7 36.9,27.5 36.6,28.1" fill="#fff" opacity="0.4"/>
      <path d="M 34,17.1 C 34,17.1 34.1,17.2 34.1,17.3 C 34.2,17.5 34.3,17.7 34.3,17.9 C 34.3,18.3 34.2,18.7 33.9,19 C 33.6,19.3 33.2,19.4 32.8,19.4 C 32.4,19.4 32,19.3 31.7,19 C 31.4,18.7 31.3,18.3 31.3,17.9 C 31.3,17.7 31.4,17.5 31.5,17.3 C 31.5,17.2 31.6,17.1 31.6,17.1 C 31.8,16.8 32,16.5 32.3,16.3 C 32.6,16.1 33,16 33.4,16 C 33.8,16 34.2,16.1 34.5,16.3 C 34.8,16.5 35,16.8 35.2,17.1" fill="#fff" opacity="0.3"/>
    </g>
  </svg>
);