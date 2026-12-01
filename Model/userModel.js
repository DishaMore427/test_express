const mongoose = require("mongoose");
const userSchema = {
  uname: {
    type: String,
    unique: true,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  password: {
    type: String,
    unique: true,
    required: true,
  },
};

const userModel = mongoose.model("u", userSchema);

module.exports = userModel;
