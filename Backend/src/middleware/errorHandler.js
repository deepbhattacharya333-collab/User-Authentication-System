export function notFound(req, res) {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  console.error(error);

  if (error?.code === 11000) {
    return res.status(409).json({ message: 'An account with this email already exists' });
  }

  if (error?.name === 'ValidationError') {
    const message = Object.values(error.errors)[0]?.message || 'Invalid input';
    return res.status(400).json({ message });
  }

  res.status(error.status || 500).json({
    message: error.status ? error.message : 'Internal server error'
  });
}
