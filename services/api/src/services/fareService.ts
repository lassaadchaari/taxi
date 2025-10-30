import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import { pool } from '../db/pool.js';
import { HttpError } from '../errors/HttpError.js';

dayjs.extend(utc);

export type FareEstimateInput = {
  time?: string;
  km: number;
  waitMinutes: number;
  fromAirport: boolean;
  bags: number;
};

type FareRule = {
  time_window: 'day' | 'night';
  pickup: number;
  per_km: number;
  wait_per_min: number;
  currency: string;
};

type Surcharge = {
  code: string;
  amount_fixed: number;
};

const RULE_VERSION = 'tunisie_official_2025';
const BAGGAGE_CODE = 'baggage';
const AIRPORT_CODE = 'airport_departure_tunis';

function determineWindow(timeIso?: string): 'day' | 'night' {
  const timestamp = timeIso ? dayjs(timeIso) : dayjs();
  if (!timestamp.isValid()) {
    throw new HttpError(400, 'Invalid time parameter');
  }
  const minutes = timestamp.hour() * 60 + timestamp.minute();
  const dayStart = 5 * 60;
  const dayEnd = 20 * 60 + 59;
  if (minutes >= dayStart && minutes <= dayEnd) {
    return 'day';
  }
  return 'night';
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}

export async function estimateFare(input: FareEstimateInput) {
  if (input.km < 0 || input.waitMinutes < 0 || input.bags < 0) {
    throw new HttpError(400, 'Distance, waiting time, and bags must be non-negative');
  }
  const window = determineWindow(input.time);

  const { rows: fareRows } = await pool.query<FareRule>(
    `SELECT time_window, pickup, per_km, wait_per_min, currency
     FROM fares
     WHERE rule_version = $1`,
    [RULE_VERSION]
  );
  if (!fareRows.length) {
    throw new HttpError(500, 'Fare rules not configured');
  }
  const fareMap = new Map<'day' | 'night', FareRule>();
  fareRows.forEach((row) => fareMap.set(row.time_window, row));
  const fareRule = fareMap.get(window);
  if (!fareRule) {
    throw new HttpError(500, `Missing fare rule for window ${window}`);
  }

  const { rows: surchargeRows } = await pool.query<Surcharge>(
    `SELECT code, amount_fixed FROM surcharges`
  );
  const surchargeMap = new Map<string, number>();
  surchargeRows.forEach((row) => surchargeMap.set(row.code, row.amount_fixed));

  const pickup = fareRule.pickup;
  const distanceComponent = fareRule.per_km * input.km;
  const waitingComponent = fareRule.wait_per_min * input.waitMinutes;
  const airportSurcharge = input.fromAirport ? surchargeMap.get(AIRPORT_CODE) ?? 0 : 0;
  const baggageSurcharge = (surchargeMap.get(BAGGAGE_CODE) ?? 0) * input.bags;

  const total = round(pickup + distanceComponent + waitingComponent + airportSurcharge + baggageSurcharge);

  return {
    currency: fareRule.currency,
    breakdown: {
      pickup: round(pickup),
      distance_component: round(distanceComponent),
      waiting_component: round(waitingComponent),
      surcharges: {
        airport: round(airportSurcharge),
        baggage: round(baggageSurcharge)
      },
      total
    },
    metadata: {
      window,
      ruleVersion: RULE_VERSION
    }
  };
}
