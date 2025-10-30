const stats = [
  { label: 'Active Drivers', value: 42 },
  { label: 'Open Rides', value: 17 },
  { label: 'Tickets Sold (30d)', value: 320 },
  { label: 'TND Revenue (30d)', value: '5,740' }
];

function Dashboard() {
  return (
    <section>
      <header style={{ marginBottom: '24px' }}>
        <h2 style={{ margin: 0 }}>Operations Overview</h2>
        <p style={{ color: '#4b5563' }}>
          Snapshot of Saffar fleet health and ticket performance over the last 30 days.
        </p>
      </header>
      <div
        style={{
          display: 'grid',
          gap: '16px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'
        }}
      >
        {stats.map((item) => (
          <article
            key={item.label}
            style={{
              padding: '16px',
              background: '#fff',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)'
            }}
          >
            <p style={{ margin: '0 0 8px', color: '#6b7280', fontSize: '.85rem' }}>{item.label}</p>
            <strong style={{ fontSize: '1.6rem' }}>{item.value}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
