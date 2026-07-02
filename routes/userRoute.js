const express = require("express");
const Router = express.Router();
const User = require("../models/users");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/expressError");
const passport = require("passport");
const { isLoggedIn, saveRedirectUrl } = require("../middlewares");
const userControls = require("../controllers/userControls");

Router.route("/signup")
  .get(userControls.signupPage)
  .post(wrapAsync(userControls.signupAction));

Router.get("/login", userControls.loginPage);

Router.post(
  "/login",
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  userControls.loginAction,
);

Router.get("/logout", isLoggedIn, userControls.logoutAction);

module.exports = Router;
