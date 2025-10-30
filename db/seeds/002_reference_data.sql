INSERT INTO users (id, email, full_name, role)
VALUES
    ('11111111-1111-1111-1111-111111111111', 'driver@saffar.tn', 'Demo Driver', 'driver'),
    ('22222222-2222-2222-2222-222222222222', 'passenger@saffar.tn', 'Demo Passenger', 'passenger')
ON CONFLICT (email) DO NOTHING;

INSERT INTO drivers (id, user_id, license_number, vehicle_plate, status)
VALUES
    ('33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'TN-DRV-001', '225TU123', 'active')
ON CONFLICT (id) DO NOTHING;

INSERT INTO rides (id, passenger_id, driver_id, status)
VALUES
    ('44444444-4444-4444-4444-444444444444', '22222222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333', 'pending')
ON CONFLICT (id) DO NOTHING;
