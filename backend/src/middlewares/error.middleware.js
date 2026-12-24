
// Converts thrown errors (including Prisma errors) into consistent JSON API responses.
// Parameters: err - Thrown error, req - Express request, res - Express response, next - Next callback.
const errorMiddleware = (err, req, res, next) => {
  console.error("API Error:", err);

  // Stores the HTTP status code to send, defaulting to 500 for unexpected errors.
  let statusCode =
  Number.isInteger(err.statusCode) &&
  err.statusCode >= 400 &&
  err.statusCode <= 599
    ? err.statusCode
    : 500;
  // Stores the client-facing error message, defaulting to a generic server error.
  let message = err.message || "Internal server error.";

  // Maps Prisma unique-constraint violations to HTTP 409 Conflict.
  if (err.code === "P2002") {
    statusCode = 409;
    message = "A record with this information already exists.";
  }

  // Maps Prisma missing-record errors to HTTP 404 Not Found.
  if (err.code === "P2025") {
    statusCode = 404;
    message = "The requested record was not found.";
  }

  // Hides internal server error details from clients in production environments.
  if (statusCode >= 500 && process.env.NODE_ENV === "production") {
    message = "Something went wrong. Please try again later.";
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorMiddleware;
