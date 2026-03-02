const logger = require("../utils/logger");

const errorMiddleware = (err, req, res, next) => {
  logger.error(err.message);

  const status = err.status || 500;
  const message = err.message || "Server Error";

  res.status(status).json({
    success: false,
    message,
  });
};

module.exports = errorMiddleware;