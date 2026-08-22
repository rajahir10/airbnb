const User = require("../models/user.js");

module.exports.rendersignupform = (req ,res) => {
    res.render("./users/signup");
}

module.exports.signup =  async(req, res, next) => {
  try {
     let {username, email, password} = req.body;
    const newUser = new User({email, username});
    const registerduser = await User.register(newUser , password);
    console.log(registerduser);
    req.login(registerduser, (err) => {
       if(err) {
         return next(err);
       }
      req.flash("success" , "user was registerd" );
      res.redirect("/listings");
    })
   
  } catch(e) {
    req.flash("error" , e.message);
    res.redirect("/signup");
  }
};

module.exports.renderloginform =  (req, res) => {
    res.render("./users/login");
}
 
module.exports.login = async(req,res) => {
   req.flash("success" , "welcome back!");
   let redirectUrl = res.locals.redirectUrl  || "/listings"; //  declare variable + fallback
   console.log("Redirecting to:", redirectUrl);             //  now this works
   res.redirect(redirectUrl);   
};

module.exports.logout = async(req,res,next) => {
   req.logout((err) => {
     if(err) {
       return next(err);
     }
     req.flash("success" , "you are logged out");
     res.redirect("/listings");
   });
};

