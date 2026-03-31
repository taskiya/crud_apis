const errorMiddleware = (err, req, res, next) => {
    // console.error(err.stack)
    const status = err.status || 500;

    res.status(status).json({
        status: status,
        message: err.message || "Internal Server Error"
    });
}

module.exports = { errorMiddleware }