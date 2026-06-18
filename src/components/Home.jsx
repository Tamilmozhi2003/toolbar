import React, { useState } from 'react';
import '../assets/style/style.css';

// ─── SVG Icon Components ─────────────────────────────────────────────────────

const IconSelect = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4l7.07 17 2.51-7.39L21 11.07z" />
  </svg>
);

const IconMove = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M12 12h.01M3 12h18M12 3v18" />
  </svg>
);

const IconShapes = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="13" width="8" height="8" rx="1" />
    <circle cx="18" cy="17" r="4" />
    <path d="M12 2l4.5 8H7.5z" />
  </svg>
);

const IconLayers = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 12l10 5 10-5" />
    <path d="M2 17l10 5 10-5" />
  </svg>
);

const IconFrame = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="2" x2="8" y2="22" />
    <line x1="16" y1="2" x2="16" y2="22" />
    <line x1="2" y1="8" x2="22" y2="8" />
    <line x1="2" y1="16" x2="22" y2="16" />
  </svg>
);

const IconProperty = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
    <circle cx="8" cy="6" r="2" fill="currentColor" stroke="none" />
    <circle cx="16" cy="12" r="2" fill="currentColor" stroke="none" />
    <circle cx="10" cy="18" r="2" fill="currentColor" stroke="none" />
  </svg>
);

const IconExport = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="12" y1="13" x2="12" y2="19" />
    <polyline points="9 16 12 19 15 16" />
  </svg>
);

const IconShare = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

const IconNotify = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const IconProfile = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconAppearance = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a10 10 0 0 1 0 20C7 22 2 17 2 12s4-8 8-10" />
    <circle cx="8.5" cy="9" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="14.5" cy="9" r="1.5" fill="currentColor" stroke="none" />
    <path d="M9 16s1.5 2 3 2 3-2 3-2" />
  </svg>
);

// On/Off toggle lock icon — changes between locked (Off) and unlocked (On)
const IconLockOn = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const IconLockOff = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 9.9-1" />
  </svg>
);

// ─── Nav Items (without Appearance — it becomes the toggle) ─────────────────
const NAV_ITEMS = [
  { id: 'select',     label: 'Select',     Icon: IconSelect     },
  { id: 'move',       label: 'Move',       Icon: IconMove       },
  { id: 'shapes',     label: 'Shapes',     Icon: IconShapes     },
  { id: 'layers',     label: 'Layers',     Icon: IconLayers     },
  { id: 'frame',      label: 'Frame',      Icon: IconFrame      },
  { id: 'property',   label: 'Property',   Icon: IconProperty   },
  { id: 'export',     label: 'Export',     Icon: IconExport     },
  { id: 'share',      label: 'Share',      Icon: IconShare      },
  { id: 'notify',     label: 'Notify',     Icon: IconNotify     },
  { id: 'profile',    label: 'Profile',    Icon: IconProfile    },
  { id: 'appearance', label: 'Appearance', Icon: IconAppearance },
];

// ─── Component ───────────────────────────────────────────────────────────────
export default function Home() {
  const [activeId, setActiveId] = useState('move');
  const [isOn, setIsOn] = useState(false); // Dynamic On/Off toggle state

  return (
    <div className="dock-wrapper">
      {/* Status label */}
      <div className="dock-status">
        {NAV_ITEMS.find((item) => item.id === activeId)?.label} clicked!
      </div>

      {/* Main toolbar capsule */}
      <nav className="dock-container">

        {/* Regular nav icons */}
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeId === id;
          return (
            <button
              key={id}
              className={`dock-item${isActive ? ' active' : ''}`}
              onClick={() => setActiveId(id)}
              aria-label={label}
              title={label}
            >
              <span className="dock-icon"><Icon /></span>
              <div className="dock-label-wrapper">
                <span className="dock-label">{label}</span>
              </div>
            </button>
          );
        })}

        {/* Divider between nav and toggle */}
        <div className="dock-divider" />

        {/* Dynamic On/Off toggle button */}
        <button
          className={`dock-item dock-toggle${isOn ? ' toggle-on' : ' toggle-off'}`}
          onClick={() => setIsOn((prev) => !prev)}
          aria-label={isOn ? 'Turn Off' : 'Turn On'}
          title={isOn ? 'Turn Off' : 'Turn On'}
        >
          <span className="dock-icon">
            {isOn ? <IconLockOn /> : <IconLockOff />}
          </span>
          <div className="dock-label-wrapper dock-label-wrapper--always-open">
            <span className="dock-label dock-label--visible">
              {isOn ? 'On' : 'Off'}
            </span>
          </div>
        </button>

      </nav>
    </div>
  );
}