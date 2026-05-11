
exports.authorizeRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "please log in" })
        } if (!roles.includes(req.user.usertype)) {
            return res.status(400).json({ message: "Access denied" })
        }
        next()
    }

}