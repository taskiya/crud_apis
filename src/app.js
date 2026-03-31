require("./config/db")
const express = require("express");
const app = express();
const usersRouter = require("./routes/users.routes")
const { errorMiddleware } = require("./middleware/error.middleware")

app.use(express.json())
    .use("/users", usersRouter)

app.get("/")

app.get("/:id", () => { })

app.post("/", () => { })

app.put("/", () => { })

app.delete("/", () => { })

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

app.use((req, res, next) => {
    res.status(404).json({ message: "Route not found" })
})

app.use(errorMiddleware)

module.exports = app
