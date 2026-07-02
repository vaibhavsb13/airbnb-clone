const User = require("../models/users");

module.exports.signupPage = (req, res) => {
  // res.send("signup page!");
  res.render("users/signupPage");
};

module.exports.signupAction = async (req, res, next) => {
  try {
    let { email, username, password } = req.body;
    const newUser = new User({
      email: email,
      username: username,
    });
    const registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "You have successfully logged in!");
      return res.redirect("/listings");
    });
    // console.log(registeredUser);
    // req.flash("success", "Signed up successfully!");
    // res.redirect("/listings");
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/signup");
  }
};

module.exports.loginPage = (req, res) => {
  res.render("users/loginPage");
};

module.exports.loginAction = async (req, res) => {
  req.flash("success", "Logged in successfully!");
  let redirectUrl = res.locals.redirectUrl
    ? res.locals.redirectUrl == "/logout"
      ? "/listings"
      : res.locals.redirectUrl
    : "/listings";
  res.redirect(redirectUrl);
};

module.exports.logoutAction = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }

    req.flash("success", "You have been logged out!");
    res.redirect("/listings");
  });
};
