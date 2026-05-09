function renderHomePage(req, res, message = "") {
  return res.render("user-login", { message });
}

function renderSignupPage(req, res, message = "") {
  return res.render("user-signup", { message });
}

module.exports = { renderHomePage, renderSignupPage };