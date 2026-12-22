import { useEffect, useState } from 'react';

import CaullyLogo from '@images/CaullyLogo.png';
import FredLogo from '@images/FredLogo.png';

import './SplashHandoff.scss';

interface SplashHandoffProps {
  user: 'caully' | 'fred';
}

const ANIMATION_MS = 4000; // 2s fold + 2s fly (fly slowed by 1s)
const REDUCED_MOTION_MS = 300;

// A hinged paper flap, one on each side of the logo.
const Wing = ({ side }: { side: 'left' | 'right' }) => (
  <div className={`paper-fold__wing paper-fold__wing--${side}`}>
    <div className="paper-fold__wing-face" />
    <div className="paper-fold__wing-back" />
  </div>
);

/**
 * Overlays the freshly-navigated-to UserHome page: reproduces the splash's
 * panned-state logo, folds it into a paper airplane, then flies off screen
 * to reveal the real hero mounted underneath.
 */
const SplashHandoff = ({ user }: SplashHandoffProps) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setVisible(false), reducedMotion ? REDUCED_MOTION_MS : ANIMATION_MS);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const logo = user === 'caully' ? CaullyLogo : FredLogo;

  return (
    <div className={`splash-handoff ${user}`}>
      <div className="paper-fold">
        <div className="paper-fold__rig">
          <Wing side="left" />
          <img src={logo} alt="" className="splash-handoff-logo" />
          <Wing side="right" />
        </div>
      </div>
    </div>
  );
};

export default SplashHandoff;
