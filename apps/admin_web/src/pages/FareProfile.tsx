const fareRules = {
  currency: 'TND',
  day: {
    pickup: 0.9,
    perKm: 0.6,
    waitPerMin: 0.15
  },
  night: {
    pickup: 1.35,
    perKm: 0.9,
    waitPerMin: 0.15
  },
  surcharges: {
    airport: 4.5,
    baggage: 1
  }
};

function FareProfile() {
  return (
    <section>
      <header style={{ marginBottom: '24px' }}>
        <h2 style={{ margin: 0 }}>Tunisie • Tarif Officiel 2025</h2>
        <p style={{ color: '#4b5563' }}>
          Authoritative configuration applied to all fare estimations. Multipliers are disabled by
          design to comply with national regulations.
        </p>
      </header>
      <div style={{ display: 'grid', gap: '16px', maxWidth: '640px' }}>
        <article style={{ background: '#fff', borderRadius: '12px', padding: '20px' }}>
          <h3>Day Window (05:00 – 20:59)</h3>
          <ul>
            <li>Pickup: {fareRules.day.pickup.toFixed(2)} {fareRules.currency}</li>
            <li>Per km: {fareRules.day.perKm.toFixed(2)} {fareRules.currency}</li>
            <li>Waiting per min: {fareRules.day.waitPerMin.toFixed(2)} {fareRules.currency}</li>
          </ul>
        </article>
        <article style={{ background: '#fff', borderRadius: '12px', padding: '20px' }}>
          <h3>Night Window (21:00 – 04:59)</h3>
          <ul>
            <li>Pickup: {fareRules.night.pickup.toFixed(2)} {fareRules.currency}</li>
            <li>Per km: {fareRules.night.perKm.toFixed(2)} {fareRules.currency}</li>
            <li>Waiting per min: {fareRules.night.waitPerMin.toFixed(2)} {fareRules.currency}</li>
          </ul>
        </article>
        <article style={{ background: '#fff', borderRadius: '12px', padding: '20px' }}>
          <h3>Surcharges</h3>
          <ul>
            <li>Tunis-Carthage Airport (pickup): {fareRules.surcharges.airport.toFixed(2)} {fareRules.currency}</li>
            <li>Baggage per piece: {fareRules.surcharges.baggage.toFixed(2)} {fareRules.currency}</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

export default FareProfile;
