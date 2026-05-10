export const errorHandler = (error, req, res, next) => {
  console.error(error);

  if (error.name === "ZodError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      details: error.issues,
    });
  }

  if (error.code === "P2002") {
    return res.status(409).json({
      success: false,
      message: "A record with this value already exists",
      details: error.meta,
    });
  }

  if (error.code === "P2025") {
    return res.status(404).json({
      success: false,
      message: "Requested record was not found",
    });
  }

  return res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Internal Server Error",
    details: error.details,
  });
};
