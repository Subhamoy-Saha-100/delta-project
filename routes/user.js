const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");
const ExpressError = require("../utils/ExpressError");
const userController = require("../controllers/user.js");

router.get("/signup",userController.renderSignUpForm);

router.post("/signup",wrapAsync(userController.signUp));

router.get("/login",userController.renderLoginForm);
router.get("/logout",userController.renderLogout);
router.post("/login",saveRedirectUrl,passport.authenticate("local", { failureRedirect: '/login', failureFlash: true }),wrapAsync(userController.login));

module.exports = router;