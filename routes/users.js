//users.js
const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapasync = require("../utils/wrapasync.js");
const passport = require("passport");
const { saveredirecturl } = require("../middlewere.js");

const conuser = require("../controller/conuser");

router.get("/signup" , conuser.rendersignupform);

router.post("/signup", wrapasync(conuser.signup));

router.get("/login", conuser.renderloginform);

router.post("/login",saveredirecturl, passport.authenticate("local", {
  failureRedirect: "/login",
  failureFlash: true,
}), conuser.login);

router.get("/logout" ,conuser.logout );

module.exports = router;