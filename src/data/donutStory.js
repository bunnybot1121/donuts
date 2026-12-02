export const TOTAL_FRAMES = 165;

export function getFrameUrl(index) {
  const frameNumber = String(index + 1).padStart(3, '0');
  return `/frames_webp/frame_${frameNumber}.webp`;
}

export const CRAFT_CARDS = [
  {
    id: 'brioche',
    eyebrow: '01 · 24-Hour Brioche',
    spec: 'Normandy Butter',
    title: 'Cloud-Light Fermented Dough',
    description:
      'Cold-proofed overnight with cultured Normandy butter so every bite is airy, golden, and never greasy.',
    accent: 'strawberry',
  },
  {
    id: 'glaze',
    eyebrow: '02 · Real Botanicals',
    spec: 'Zero Artificial Dyes',
    title: 'Pressed Strawberry & Uji Matcha',
    description:
      'Our pastel hues come strictly from Loire Valley strawberries and stone-ground Japanese green tea.',
    accent: 'mint',
  },
  {
    id: 'crunch',
    eyebrow: '03 · Hand-Finished',
    spec: '70% Belgian Cocoa',
    title: 'Crisp Batons & Warm Drizzle',
    description:
      'Topped to order with delicate pastel sugar batons and tempered dark chocolate ribbons.',
    accent: 'cocoa',
  },
];

export const FLAVORS = [
  {
    id: 'strawberry',
    name: 'Strawberry Dream',
    origin: 'Loire Valley Berry',
    profile: 'Bright · Jammy · Crisp',
    pairing: 'Cold-brewed white tea or oat cortado',
    sweetness: 75,
    note: 'Sun-ripened strawberry reduction folded over warm vanilla brioche with crisp pastel sugar batons.',
    swatch: 'var(--color-strawberry)',
    targetProgress: 0.1,
  },
  {
    id: 'matcha',
    name: 'Kyoto Matcha',
    origin: 'First-Harvest Uji',
    profile: 'Velvety · Umami · Dual-Glazed',
    pairing: 'Iced hojicha latte or sparkling yuzu',
    sweetness: 55,
    note: 'Ceremonial Uji green tea paired side-by-side with sweet cream glaze and a hint of sea salt.',
    swatch: 'var(--color-mint)',
    targetProgress: 0.62,
  },
  {
    id: 'cocoa',
    name: 'Belgian Cocoa',
    origin: '70% Single-Origin',
    profile: 'Silky · Roasted · Drizzled',
    pairing: 'Single-origin espresso or warm milk',
    sweetness: 65,
    note: 'Silky 70% dark chocolate ribbons drizzled across dual-glazed brioche just before boxing.',
    swatch: 'var(--color-cocoa)',
    targetProgress: 0.84,
  },
];

export const BOX_OPTIONS = [
  {
    id: 'box-4',
    label: 'Box of 4',
    count: 4,
    price: 22,
    perDonut: '$5.50 / donut',
    subtitle: 'Curated tasting quartet',
    contents: ['2× Strawberry Dream', '1× Kyoto Matcha', '1× Belgian Cocoa'],
  },
  {
    id: 'box-6',
    label: 'Box of 6',
    count: 6,
    price: 31,
    perDonut: '$5.16 / donut · Save $2',
    subtitle: 'Signature sharing box',
    contents: ['2× Strawberry Dream', '2× Kyoto Matcha', '2× Belgian Cocoa'],
  },
];
