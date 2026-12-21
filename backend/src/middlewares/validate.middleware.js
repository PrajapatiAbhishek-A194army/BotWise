
// Creates a middleware that validates and normalizes req.body using a Zod schema.
// Parameter: schema - The Zod schema describing the expected request body.
const validate = (schema) => {
  // Runs schema validation and returns detailed field errors when input is invalid.
  // Parameters: req - Express request, res - Express response, next - Next middleware callback.
  return (req, res, next) => {
    // Stores the non-throwing Zod validation outcome for the incoming request body.
    const result = schema.safeParse(req.body);

    // Returns HTTP 400 with field-level messages when validation fails.
    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        // Formats each Zod validation issue into a readable field/message pair.
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    // Replaces req.body with the validated and normalized data (trimmed, lowercased, etc.).
    req.body = result.data;

    next();
  };
};

export default validate;
