// src/lib/road-status.ts - which products carry the "Offroad Sport" label in lists and filters.
// E-bikes, batteries and riding gear show their category instead: their legal notice depends on the version or does not apply.
const OFFROAD = new Set(['komplette-e-motos', 'e-bike-umbausaetze', 'komponenten-drivetrain']);

export const isOffroad = (p: { isStVZO?: boolean; category: string }) => !p.isStVZO && OFFROAD.has(p.category);
