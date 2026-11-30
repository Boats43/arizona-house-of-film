// ASWF — American Standard Window Films. Manufactured in Las Vegas, NV (made in the USA).
// Source: ASWF Flat Glass Price List, April 2026. Specs only — no prices on the site.
// shades = available shade numbers; mil = film thickness.

export const aswfSeries = [
  { id: 'exclusive', name: 'Exclusive Series' },
  { id: 'dual-reflective', name: 'Dual Reflective Series' },
  { id: 'solar', name: 'Solar Series' },
  { id: 'design', name: 'Design Series' },
  { id: 'safety', name: 'Safety (Clear)' },
  { id: 'solar-safety', name: 'Solar Safety' },
  { id: 'anti-graffiti', name: 'Anti-Graffiti (Clear, Exterior)' },
  { id: 'specialty', name: 'Reflect Guard' },
];

export const aswfProducts = [
  // EXCLUSIVE SERIES
  { series: 'exclusive', name: 'Aurora', note: 'Premium IR-blocking', shades: [40, 70], mil: '1.5' },
  { series: 'exclusive', name: 'Twilight', note: 'Non-reflective, low absorption', shades: [10, 20, 25], mil: '2.0' },
  { series: 'exclusive', name: 'Twilight Gray', note: '', shades: [5], mil: '2.0' },

  // DUAL REFLECTIVE SERIES
  { series: 'dual-reflective', name: 'Illusion', note: 'One-way mirror', shades: [7], mil: '2.0' },
  { series: 'dual-reflective', name: 'Daydream', note: 'Residential', shades: [5, 15, 25, 35], mil: '1.5' },
  { series: 'dual-reflective', name: 'Sky', note: 'Commercial', shades: [10, 20, 30, 40], mil: '1.5' },

  // SOLAR SERIES
  { series: 'solar', name: 'Legacy', note: 'Titanium nitride sputtered', shades: [40, 50, 70], mil: '1.5' },
  { series: 'solar', name: 'Nature', note: 'Neutral sputtered', shades: [10, 20, 30, 40, 50], mil: '1.5' },
  { series: 'solar', name: 'Horizon', note: 'Bronze sputtered', shades: [20, 35], mil: '1.5' },
  { series: 'solar', name: 'Moonlight', note: 'Non-reflective privacy', shades: [5, 10, 25], mil: '1.5' },
  { series: 'solar', name: 'Reflection', note: 'Silver, reflective both sides', shades: [25, 35, 50], mil: '1.5' },
  { series: 'solar', name: 'Firewall', note: 'Nano-ceramic IR blocking', shades: [70], mil: '1.5' },

  // DESIGN SERIES
  { series: 'design', name: 'UV Clear', note: '', shades: [], mil: '1.5' },
  { series: 'design', name: 'White Frost', note: '', shades: [], mil: '2.0' },
  { series: 'design', name: 'White Out', note: '', shades: [], mil: '2.0' },
  { series: 'design', name: 'Black Out', note: '', shades: [], mil: '2.0' },

  // SAFETY (CLEAR)
  { series: 'safety', name: 'Crystal Guard Safety Film', note: '', shades: [], mil: '4' },
  { series: 'safety', name: 'Crystal Guard Safety Film', note: '', shades: [], mil: '7' },
  { series: 'safety', name: 'Crystal Guard Safety Film', note: 'ANSI Z97', shades: [], mil: '8' },
  { series: 'safety', name: 'Crystal Guard Safety Film', note: 'ANSI Z97', shades: [], mil: '12' },
  { series: 'safety', name: 'Crystal Guard Safety Film', note: 'UL 972', shades: [], mil: '16' },
  { series: 'safety', name: 'Crystal Guard Safety Film', note: '', shades: [], mil: '18' },
  { series: 'safety', name: 'Crystal Guard Safety Film', note: 'ASTM F3561 Level 2', shades: [], mil: '21' },
  { series: 'safety', name: 'Crystal Guard Safety Film', note: 'ASTM F3561 Level 2', shades: [], mil: '24' },

  // SOLAR SAFETY
  { series: 'solar-safety', name: 'Solar Safety Silver', note: '', shades: [20], mil: '4' },
  { series: 'solar-safety', name: 'Solar Safety Silver', note: '', shades: [20], mil: '8' },
  { series: 'solar-safety', name: 'Solar Safety Nature', note: '', shades: [20, 40], mil: '4' },
  { series: 'solar-safety', name: 'Solar Safety Nature', note: '', shades: [20, 40], mil: '8' },
  { series: 'solar-safety', name: 'Solar Safety Daydream', note: '', shades: [25], mil: '9' },
  { series: 'solar-safety', name: 'Solar Safety Legacy', note: '', shades: [50], mil: '10' },

  // ANTI-GRAFFITI (CLEAR, EXTERIOR)
  { series: 'anti-graffiti', name: 'Anti-Graffiti Film', note: 'Clear, exterior', shades: [], mil: '4' },
  { series: 'anti-graffiti', name: 'Anti-Graffiti Film', note: 'Clear, exterior', shades: [], mil: '6' },
  { series: 'anti-graffiti', name: 'Anti-Graffiti Film', note: 'Clear, exterior', shades: [], mil: '7' },

  // REFLECT GUARD
  {
    series: 'specialty',
    name: 'Reflect Guard',
    note: 'Exterior turf-burn film',
    shades: [70],
    mil: '4',
    specs: [
      '70% visible light transmission',
      '4 mil',
      '40% absorption',
      'Low interior and exterior reflectivity',
      'Safe on the exterior of Low-E and laminated glass',
      'Any interior film added later voids the warranty',
    ],
  },
];
