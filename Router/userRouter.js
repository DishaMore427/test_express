const express = require("express");
const {
  registerForm,
  register,
  loginForm,
  login,
  dashboard,
} = require("../Controller/userController");

const router = express.Router();

router.get("/", registerForm);
router.post("/register", register);

router.get("/login", loginForm);
router.post("/login", login);

router.get("/dashboard", dashboard);

module.exports = router;
