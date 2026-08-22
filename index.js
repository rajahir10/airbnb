

//index.js
const express = require("express");
const app = express();
const mongoose = require('mongoose');
const path = require("path");
const methodoverride = require("method-override");
const ejsmate = require("ejs-mate");
const ExpressError = require("./utils/expresserror.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const localstrategy = require("passport-local");
const User = require("./models/user.js");


//route file
const listingRoutes = require("./routes/listings.js");
const reviewRoutes  = require("./routes/reviews.js");
const userRoutes    = require("./routes/users.js");


//app setup
app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname, "views"));
app.use(express.urlencoded({extended : true}));
app.use(methodoverride("_method"));
app.engine('ejs', ejsmate);
app.use(express.static(path.join(__dirname , "/public")))


//database
main()  
 .then(() => {
    console.log("successful");
 })
 .catch((err) => {
    console.log(err);
 });

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/airbnb");
}

//session and flash
const sessionOption = {
   secret: "mysecreat",
   resave: false,
   saveUninitialized: true,
   cookie: {
      expires: Date.now() + 7 *24 * 60 *60 *1000,
      maxAge: 7 *24 * 60 *60 *1000,
   },
};

app.use(session(sessionOption));
app.use(flash());

//passport
app.use(passport.initialize());
app.use(passport.session());
passport.use(new localstrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//flashlocals
app.use((req, res, next) => {
   res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.curruser = req.user;
   next();
});

//routes
app.get("/" , (req, res) => res.send("server is connected"));

app.use("/listings", listingRoutes);
app.use("/listings/:id/reviews", reviewRoutes);
app.use("/", userRoutes);



//404
app.use((req, res, next) => {
    next(new ExpressError(404, "page not found"));
});


//error handler
app.use((err, req, res, next) => {
 let {statuscode = 500 , message="something went wrong"} = err;
 res.render("listings/error" , {message})
});


const port = 8080;
app.listen(8080, () => {
   console.log("server is listening on port 8080");
});











