function errorMiddleware(err, req, res, next) {
  console.error(err.message);
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ success: false, message: err.message });
  }
  if (err.name === "MongoServerError" && err.code === 11000) {
    return res.status(400).json({ success: false, message: "Duplicate value" });
  }
  res.status(500).json({ success: false, message: "Internal server error" });
}
module.exports = errorMiddleware;
