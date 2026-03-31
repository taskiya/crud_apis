const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/nodejs_tutorial")
.then(() => console.log("Database connected successfully"))
.catch((err) => console.log(err));