// ASWF — American Standard Window Films. Manufactured in Las Vegas, NV (made in the USA).
// Names only unless a spec is listed. Do NOT add specs or prices that are not supplied by the manufacturer.

export const aswfCategories = [
  { id: 'premium-architectural', name: 'Premium Architectural' },
  { id: 'solar', name: 'Solar' },
  { id: 'safety', name: 'Safety' },
  { id: 'anti-graffiti', name: 'Anti-Graffiti' },
  { id: 'design', name: 'Design' },
  { id: 'specialty', name: 'Specialty' },
];

const named = (category, names) => names.map((name) => ({ name, category, specs: [] }));

const crystalGuardStandards = {
  8: 'ANSI Z97',
  12: 'ANSI Z97',
  16: 'UL 972',
  21: 'ASTM F3561 Level 2',
  24: 'ASTM F3561 Level 2',
};

export const aswfProducts = [
  ...named('premium-architectural', ['Exclusive', 'Aurora', 'Twilight']),
  ...named('solar', ['Legacy', 'Nature', 'Daydream', 'Sky', 'Illusion', 'Moonlight', 'Reflection', 'Horizon', 'Firewall']),
  ...[4, 7, 8, 11, 12, 14, 16, 18, 21, 24].map((mil) => ({
    name: `Crystal Guard ${mil} mil`,
    category: 'safety',
    mil,
    specs: crystalGuardStandards[mil] ? [crystalGuardStandards[mil]] : [],
  })),
  { name: 'Solar Safety', category: 'safety', specs: [] },
  { name: 'Anti-Graffiti Series', category: 'anti-graffiti', specs: [] },
  ...named('design', ['White Frost', 'White Out', 'Black Out', 'UV Clear', 'Removable White Frost', 'Removable Black Out']),
  {
    name: 'Reflect Guard',
    category: 'specialty',
    description: 'Exterior turf-burn film.',
    specs: [
      '70% visible light transmission',
      '40% absorption',
      'Low interior and exterior reflectivity',
      '3-year warranty',
      'Safe on the exterior of Low-E and laminated glass',
      'Any interior film added later voids the warranty',
    ],
  },
];
