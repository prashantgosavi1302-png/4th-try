/* ============================================================
 * utils/ApiError.js
 * ------------------------------------------------------------
 * A small custom Error subclass that carries an HTTP status
 * code alongside the message. Controllers/services throw this;
 * the global error handler middleware knows how to turn it into
 * the correct JSON response.
 * ============================================================ */

class ApiError extends Error {
  /**
   * @param {number} statusCode - HTTP status code to send
   * @param {string} message - human-readable error message
   */
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.name = "ApiError";
  }
}

module.exports = ApiError;
