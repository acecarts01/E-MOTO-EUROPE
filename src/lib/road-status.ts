// src/lib/road-status.ts - which products carry the "Offroad Sport" label in lists and filters.
// E-bikes, batteries and riding gear show their category instead: their legal notice depends on the version or does not apply.
const OFFROAD = new Set(['komplette-e-motos', 'e-bike-umbausaetze', 'komponenten-drivetrain']);

// Type-approved road vehicles sold with a CoC: they are not off-road only.
const ROAD_APPROVED = new Set(['kayo-ec2i-txe']);

export const isOffroad = (p: { slug?: string; isStVZO?: boolean; category: string }) =>
  !p.isStVZO && !ROAD_APPROVED.has(p.slug ?? '') && OFFROAD.has(p.category);
