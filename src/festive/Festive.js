import React, { useState } from 'react';

import { isFestive, newYear } from './config';
import garland from './assets/festive-garland.svg';
import hat from './assets/festive-hat.svg';
import gift from './assets/festive-gift.svg';
import './festive.css';

// A string of lights that hangs from the top of its (relative) container
export const FestiveGarland = ({ top = 0 }) => {
  if (!isFestive()) return null;
  return (
    <div
      className='festive-garland'
      style={{ top, backgroundImage: `url(${garland})` }}
      aria-hidden='true'
    />
  );
};

// A Santa hat perched on whatever it wraps (the logo)
export const FestiveHat = ({ children, left = -6, top = -12, size = 26 }) => {
  if (!isFestive()) return children;
  return (
    <span className='festive-hat-wrap'>
      {children}
      <img
        className='festive-hat'
        src={hat}
        alt=''
        aria-hidden='true'
        style={{ left, top, width: size }}
      />
    </span>
  );
};

const FLAKES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47 + 5) % 100,
  size: 3 + (i % 3),
  duration: 11 + (i % 7) * 2,
  delay: -((i * 13) % 17),
}));

// Light snowfall inside its (relative) container; never blocks clicks and is
// switched off for people who prefer reduced motion
export const FestiveSnow = () => {
  if (!isFestive()) return null;
  return (
    <div className='festive-snow' aria-hidden='true'>
      {FLAKES.map((f, i) => (
        <span
          key={i}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

// Pill shown above the landing page headline
export const FestivePill = () => {
  if (!isFestive()) return null;
  return (
    <p className='festive-pill'>
      <span aria-hidden='true'>✦</span> Season&rsquo;s greetings: Merry
      Christmas and a prosperous {newYear()}
    </p>
  );
};

const DISMISS_KEY = `festive-greeting-dismissed-${newYear()}`;

const readDismissed = () => {
  try {
    return localStorage.getItem(DISMISS_KEY) === '1';
  } catch (e) {
    return false;
  }
};

// Greeting card on the signed-in dashboard; can be closed for the season
export const FestiveGreeting = ({ user }) => {
  const [dismissed, setDismissed] = useState(readDismissed);
  if (!isFestive() || dismissed) return null;

  const firstName = user && user.name ? user.name.trim().split(' ')[0] : '';
  const close = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch (e) {
      // private mode: the card just comes back next visit
    }
  };

  return (
    <aside className='festive-greeting' aria-label='Season greeting'>
      <img src={gift} alt='' aria-hidden='true' />
      <div>
        <strong>
          Season&rsquo;s greetings{firstName ? `, ${firstName}` : ''}!
        </strong>
        <p>
          Wishing you a joyful Christmas and a prosperous {newYear()} from all
          of us at NextDecadeMiners.
        </p>
      </div>
      <button type='button' onClick={close} aria-label='Dismiss greeting'>
        &times;
      </button>
    </aside>
  );
};
