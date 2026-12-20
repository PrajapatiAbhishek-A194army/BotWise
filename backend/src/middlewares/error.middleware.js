
const errorMiddleware = (err, req, res, next) => {
  console.error("API Error:", err);

  // Default error status and message.
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error.";

  // Handle Prisma duplicate-record errors.
  if (err.code === "P2002") {
    statusCode = 409;
    message = "A record with this information already exists.";
  }

  // Handle Prisma record-not-found errors.
  if (err.code === "P2025") {
    statusCode = 404;
    message = "The requested record was not found.";
  }

  // Do not expose internal server details in production.
  if (statusCode >= 500 && process.env.NODE_ENV === "production") {
    message = "Something went wrong. Please try again later.";
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorMiddleware;
