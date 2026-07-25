function isLoggedIn(req, res, next) {
    if (!req.session.userId) {
        return res.redirect("/login");
    }
    next(); // tells Express "checks passed, continue to the actual route"
}

module.exports = isLoggedIn;