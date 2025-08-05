const express = require("express")
const User = require("../models/user");
const asyncWrap = require("../utils/asyncWrap");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");
const router = express.Router();
const controller = require("../controller/user")


//signup
router.route("/signup").get(controller.getSignup ).post(asyncWrap( controller.postSignup))

//login
router.route("/login").get( controller.getLogin).post(saveRedirectUrl ,passport.authenticate("local", {failureRedirect: "/login", failureFlash: true}), asyncWrap(controller.postLogin))


//logout
router.get("/logout", controller.logout)

module.exports = router

