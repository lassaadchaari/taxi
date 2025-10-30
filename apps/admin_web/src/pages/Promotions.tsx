const promotions = [
  {
    id: 'PROMO-001',
    name: 'Starter Pack Bonus',
    description: 'New drivers receive +2 tickets on their first 5-pack purchase.',
    active: true
  },
  {
    id: 'PROMO-002',
    name: 'Night Shift Booster',
    description: 'Between 21:00 and 04:59, buy 20 tickets and get 2 free.',
    active: false
  }
];

function Promotions() {
  return (
    <section>
      <header style={{ marginBottom: '24px' }}>
        <h2 style={{ margin: 0 }}>Ticket Promotions</h2>
        <p style={{ color: '#4b5563' }}>
          Configure ticket pack incentives. Promotions are synced to the API and require approval
          before publication.
        </p>
      </header>
      <div style={{ display: 'grid', gap: '16px' }}>
        {promotions.map((promo) => (
          <article
            key={promo.id}
            style={{
              background: '#fff',
              padding: '20px',
              borderRadius: '12px',
              border: promo.active ? '2px solid #22c55e' : '1px solid #e5e7eb'
            }}
          >
            <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <h3 style={{ margin: 0 }}>{promo.name}</h3>
              <span style={{ color: promo.active ? '#22c55e' : '#6b7280' }}>
                {promo.active ? 'Active' : 'Draft'}
              </span>
            </header>
            <p style={{ margin: 0, color: '#4b5563' }}>{promo.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Promotions;
