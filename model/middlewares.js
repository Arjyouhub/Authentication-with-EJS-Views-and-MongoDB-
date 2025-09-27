export const isAuth = (req, res, next) => {
    if (req.session.user && req.session.user.role == "user") {
        return next();
    }
    res.redirect("/login");
};

export const adminAuth = (req, res, next) => {
    if (req.session.adminUser && req.session.adminUser.role == "admin") {
        return next();
    }
    res.redirect("/login/admin");
};
