const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/User");
const { userSchema } = require("../validation/userValidation");

// REGISTER FORM
router.get("/register", (req, res) => {
    res.render("auth/register");
});

// REGISTER
router.post("/register", async (req, res) => {
    try {
        const { error } = userSchema.validate(req.body);
        if (error) {
            req.flash("error", error.details[0].message);
            return res.redirect("/register");
        }

        const { username, password, age, phoneNumber, gender, monthlyIncome, address } = req.body;

        const newUser = new User({
            username,
            age,
            phoneNumber,
            gender,
            monthlyIncome,
            address: { location: address }
        });

        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, err => {
            if (err) return next(err);
            req.flash("success", "Registered Successfully");
            res.redirect("/");
        });

    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/register");
    }
});

// LOGIN FORM
router.get("/login", (req, res) => {
    res.render("auth/login");
});

// LOGIN
router.post("/login", passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true
}), (req, res) => {
    req.flash("success", "Welcome Back!");
    res.redirect("/");
});

// LOGOUT
router.get("/logout", (req, res) => {
    req.logout(() => {
        req.flash("success", "Logged out");
        res.redirect("/");
    });
});

module.exports = router;