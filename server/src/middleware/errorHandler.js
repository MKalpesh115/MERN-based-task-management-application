const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || err.status ||
    (err.name === 'CastError' || err.name === 'ValidationError' ? 400 : 500);
  if (statusCode >= 500) {
    console.error(err.stack || err);
  }
  res.status(statusCode).json({
    error: statusCode === 500 ? 'Internal Server Error' : err.message,
    ...(err.name === 'ValidationError' && { details: Object.values(err.errors).map((item) => item.message) })
  });
};

module.exports = errorHandler;