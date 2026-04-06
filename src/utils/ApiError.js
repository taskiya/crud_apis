class ApiError extends Error {
  constructor(status, message, errors, name) {
    super(message);
    this.message = message;
    this.status = status;
    this.errors = errors;
    this.name = name;
  }
}

module.exports = ApiError;