import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { estimateFare } from '../src/services/fareService.js';
import { pool } from '../src/db/pool.js';

type FareRow = {
  time_window: 'day' | 'night';
  pickup: number;
  per_km: number;
  wait_per_min: number;
  currency: string;
};

type SurchargeRow = {
  code: string;
  amount_fixed: number;
};

const fareRows: FareRow[] = [
  { time_window: 'day', pickup: 0.9, per_km: 0.6, wait_per_min: 0.15, currency: 'TND' },
  { time_window: 'night', pickup: 1.35, per_km: 0.9, wait_per_min: 0.15, currency: 'TND' }
];

const surchargeRows: SurchargeRow[] = [
  { code: 'airport_departure_tunis', amount_fixed: 4.5 },
  { code: 'baggage', amount_fixed: 1 }
];

beforeEach(() => {
  vi.restoreAllMocks();
  let callCount = 0;
  vi.spyOn(pool, 'query').mockImplementation(async () => {
    callCount += 1;
    if (callCount === 1) {
      return { rows: fareRows } as any;
    }
    return { rows: surchargeRows } as any;
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Tunisie • Tarif Officiel 2025 fare estimation', () => {
  it('Jour, 10 km, 0 wait, no surcharges', async () => {
    const result = await estimateFare({
      km: 10,
      waitMinutes: 0,
      bags: 0,
      fromAirport: false,
      time: '2025-05-01T10:00:00Z'
    });
    expect(result.breakdown.total).toBe(6.9);
  });

  it('Jour, 12 km, 3 min wait', async () => {
    const result = await estimateFare({
      km: 12,
      waitMinutes: 3,
      bags: 0,
      fromAirport: false,
      time: '2025-05-01T12:00:00Z'
    });
    expect(result.breakdown.total).toBe(8.55);
  });

  it('Nuit, 5 km, 2 min, airport, 1 bag', async () => {
    const result = await estimateFare({
      km: 5,
      waitMinutes: 2,
      bags: 1,
      fromAirport: true,
      time: '2025-05-01T22:00:00Z'
    });
    expect(result.breakdown.total).toBe(11.65);
  });

  it('Nuit, 0 km, 10 min', async () => {
    const result = await estimateFare({
      km: 0,
      waitMinutes: 10,
      bags: 0,
      fromAirport: false,
      time: '2025-05-01T02:00:00Z'
    });
    expect(result.breakdown.total).toBe(2.85);
  });
});
