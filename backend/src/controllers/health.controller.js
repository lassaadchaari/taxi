export const healthController = {
  status: (_req, res) => {
    res.json({
      service: 'saffar-taxi-api',
      status: 'online',
      timestamp: new Date().toISOString(),
    });
  },
};
