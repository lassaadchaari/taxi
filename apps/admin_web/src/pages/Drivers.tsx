import { useMemo } from 'react';

const drivers = [
  { id: 'DRV-001', name: 'Amine Haddad', tickets: 8, status: 'Online' },
  { id: 'DRV-002', name: 'Rania Sfaxi', tickets: 1, status: 'Needs tickets' },
  { id: 'DRV-003', name: 'Hatem Ben Ali', tickets: 14, status: 'Offline' }
];

function Drivers() {
  const lowTicketDrivers = useMemo(() => drivers.filter((driver) => driver.tickets <= 2), []);

  return (
    <section>
      <header style={{ marginBottom: '24px' }}>
        <h2 style={{ margin: 0 }}>Drivers</h2>
        <p style={{ color: '#4b5563' }}>
          Monitor driver ticket balances and availability. Drivers with fewer than two tickets are
          highlighted for proactive outreach.
        </p>
      </header>
      <div style={{ display: 'grid', gap: '12px' }}>
        {drivers.map((driver) => (
          <article
            key={driver.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              background: '#fff',
              padding: '16px 20px',
              borderRadius: '10px',
              border: lowTicketDrivers.includes(driver) ? '2px solid #f97316' : '1px solid #e5e7eb'
            }}
          >
            <div>
              <strong>{driver.name}</strong>
              <p style={{ margin: '4px 0', color: '#6b7280' }}>{driver.id}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0 }}>Tickets: {driver.tickets}</p>
              <span style={{ color: '#2563eb', fontWeight: 600 }}>{driver.status}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Drivers;
