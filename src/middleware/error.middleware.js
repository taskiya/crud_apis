const errorMiddleware = (err, req, res, next) => {
    if (err.name === "ValidationError" || err.name == "custom") {
        const errors = {};

        for (let field in err.errors) {
            errors[field] = err.errors[field].message;
        }

        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors
        })
    }


    res.status(err.status || 500).json({
        success: "false",
        message: err.message || "Internal Server Error",
    });
}

module.exports = { errorMiddleware }