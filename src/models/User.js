const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"]
  },
  age: {
    type: Number,
    required: [true, "Age is required"],
    min: [18, "Age must be at least 18"],
    cast: "Age must be a number"
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    match: [/.+\@.+\..+/, "Invalid email format"]
  },
  hobbies: {
    type: [String],
    validate: {
      validator: function (arr) {
        if (arr.length === 0) return false;
        return true
      },
      message: "At least one hobby required"
    }
  }
});

const User = mongoose.model("User", userSchema);

module.exports = User;