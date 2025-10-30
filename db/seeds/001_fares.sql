INSERT INTO fares (rule_version, time_window, pickup, per_km, wait_per_min, currency, notes)
VALUES
    ('tunisie_official_2025', 'day', 0.90, 0.60, 0.15, 'TND', 'Day window 05:00-20:59'),
    ('tunisie_official_2025', 'night', 1.35, 0.90, 0.15, 'TND', 'Night window 21:00-04:59')
ON CONFLICT (rule_version, time_window) DO UPDATE
SET pickup = EXCLUDED.pickup,
    per_km = EXCLUDED.per_km,
    wait_per_min = EXCLUDED.wait_per_min,
    currency = EXCLUDED.currency,
    notes = EXCLUDED.notes;

INSERT INTO surcharges (code, label, amount_fixed, conditions_json)
VALUES
    ('airport_departure_tunis', 'Tunis-Carthage Airport Pickup', 4.50, '{"applies":"from_airport_only"}'),
    ('baggage', 'Baggage (per piece)', 1.00, '{"per":"bag"}')
ON CONFLICT (code) DO UPDATE
SET label = EXCLUDED.label,
    amount_fixed = EXCLUDED.amount_fixed,
    conditions_json = EXCLUDED.conditions_json;
