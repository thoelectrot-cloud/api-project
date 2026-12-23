function notFound(req, res) {
  res.status(404).json({ error: 'Route not found' });
}

// Error middleware: it must have 4 parameters
function errorHandler(err, req, res, next) {
  if (err.code === 'P2025') return res.status(404).json({ error: 'Not found' });
  if (err.code === 'P2002') return res.status(400).json({ error: 'This value already exists' });
  if (err.code === 'P2003') return res.status(400).json({ error: 'Related record does not exist' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });

  console.error(err);
  res.status(500).json({ error: 'Server error' });
}

module.exports = { notFound, errorHandler };
