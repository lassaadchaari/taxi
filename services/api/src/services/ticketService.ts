import { randomBytes } from 'crypto';
import { pool, withTransaction } from '../db/pool.js';
import { HttpError } from '../errors/HttpError.js';

const VALID_PACK_SIZES = [5, 10, 20];

type TicketRow = {
  id: string;
  driver_id: string;
  pack_size: number;
  code: string;
  status: 'active' | 'depleted' | 'cancelled';
  remaining: number;
};

type RideRow = {
  id: string;
  driver_id: string | null;
};

function generateCode(packSize: number) {
  const suffix = randomBytes(3).toString('hex').toUpperCase();
  return `TN-${packSize}-${suffix}`;
}

export async function purchaseTicketPack(driverId: string, packSize: number) {
  if (!VALID_PACK_SIZES.includes(packSize)) {
    throw new HttpError(400, 'Invalid pack size. Valid options are 5, 10, or 20.');
  }
  const code = generateCode(packSize);
  const result = await pool.query<{ id: string; code: string; remaining: number }>(
    `INSERT INTO tickets (driver_id, pack_size, code, status, remaining)
     VALUES ($1, $2, $3, 'active', $2)
     RETURNING id, code, remaining`,
    [driverId, packSize, code]
  );
  return {
    ticketId: result.rows[0].id,
    code: result.rows[0].code,
    remaining: result.rows[0].remaining
  };
}

export async function getDriverTicketBalance(driverId: string) {
  const { rows } = await pool.query<{ balance: number }>(
    `SELECT COALESCE(SUM(remaining), 0)::INT AS balance
     FROM tickets
     WHERE driver_id = $1 AND status = 'active'`,
    [driverId]
  );
  return rows[0].balance ?? 0;
}

export async function deductTicketForRide(rideId: string, driverId?: string) {
  return withTransaction(async (client) => {
    const rideRes = await client.query<RideRow>(
      `SELECT id, driver_id FROM rides WHERE id = $1 FOR UPDATE`,
      [rideId]
    );
    if (!rideRes.rowCount) {
      throw new HttpError(404, 'Ride not found');
    }
    const ride = rideRes.rows[0];
    const effectiveDriverId = driverId ?? ride.driver_id;
    if (!effectiveDriverId) {
      throw new HttpError(400, 'Driver ID is required to deduct a ticket');
    }

    const ticketRes = await client.query<TicketRow>(
      `SELECT * FROM tickets
       WHERE driver_id = $1 AND status = 'active' AND remaining > 0
       ORDER BY purchased_at ASC
       FOR UPDATE SKIP LOCKED
       LIMIT 1`,
      [effectiveDriverId]
    );
    if (!ticketRes.rowCount) {
      throw new HttpError(409, 'Driver has no available tickets');
    }

    const ticket = ticketRes.rows[0];
    const remaining = ticket.remaining - 1;

    await client.query(
      `UPDATE tickets
       SET remaining = $1,
           status = CASE WHEN $1 = 0 THEN 'depleted' ELSE status END,
           updated_at = NOW()
       WHERE id = $2`,
      [remaining, ticket.id]
    );

    await client.query(
      `UPDATE rides
       SET driver_id = $1,
           status = 'accepted',
           ticket_id = $2,
           ticket_deducted_at = NOW()
       WHERE id = $3`,
      [effectiveDriverId, ticket.id, rideId]
    );

    return { ticketId: ticket.id, remaining };
  });
}
