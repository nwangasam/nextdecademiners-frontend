import bronze from '../assets/illustrations/badge-bronze.svg';
import silver from '../assets/illustrations/badge-silver.svg';
import gold from '../assets/illustrations/badge-gold.svg';
import platinum from '../assets/illustrations/badge-platinum.svg';

// The four plans. `planString` is exactly what the API stores on a deposit.
export const PLANS = [
  {
    id: 'bronze',
    name: 'Bronze',
    rate: '1.4%',
    every: 'every 24 hrs',
    planString: '1.4% Profit in 24 hrs',
    min: 100,
    max: 499,
    badge: bronze,
    blurb: 'Daily returns for smaller amounts',
  },
  {
    id: 'silver',
    name: 'Silver',
    rate: '4%',
    every: 'every 65 min',
    planString: '4% Profit in 65 min',
    min: 500,
    max: 2999,
    badge: silver,
    blurb: 'Fast cycles, paid through the day',
  },
  {
    id: 'gold',
    name: 'Gold',
    rate: '10%',
    every: 'every 24 hrs',
    planString: '10% Profit in 24 hrs',
    min: 3000,
    max: 9999,
    badge: gold,
    blurb: 'Higher daily returns',
  },
  {
    id: 'platinum',
    name: 'Platinum',
    rate: '15%',
    every: 'every 7 days',
    planString: '15% Profit in 7 days',
    min: 10000,
    max: 100000,
    badge: platinum,
    blurb: 'Weekly returns for large amounts',
  },
];

export const planByString = (s) => PLANS.find((p) => p.planString === s);

export const planRange = (p) =>
  `$${p.min.toLocaleString('en-US')} – $${p.max.toLocaleString('en-US')}`;

// The plan an amount falls into, if any
export const planForAmount = (amount) =>
  PLANS.find((p) => Number(amount) >= p.min && Number(amount) <= p.max);
