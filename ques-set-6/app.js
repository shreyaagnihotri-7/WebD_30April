const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const flash = require("connect-flash");
const methodOverride = require("method-override");

const ejsMate = require("ejs-mate");

const app = express();

app.engine("ejs", ejsMate);

const User = require("./models/User");



mongoose.connect("mongodb://127.0.0.1:27017/testDB")
.then(()=> console.log("Mongo Connected"))
.catch(err => console.log(err));

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method"));

app.use(session({
    secret: "secretcode",
    resave: false,
    saveUninitialized: false
}));

app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// global user
app.use((req, res, next) => {
    res.locals.currentUser = req.user;
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

app.use("/", require("./routes/index"));
app.use("/", require("./routes/auth"));

app.listen(8000, () => {
    console.log("Server running on port 8000");
});










// const express = require("express");
// const mongoose = require("mongoose");

// const app = express();

// console.log("App started");

// mongoose.connect("mongodb://127.0.0.1:27017/testDB")
// .then(() => console.log("Mongo Connected"))
// .catch(err => console.log(err));

// app.get("/", (req, res) => {
//   res.send("Server is working");
// });

// app.listen(8080, () => {
//   console.log("Server running on port 8080");
// });