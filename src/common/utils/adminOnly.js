function adminOnly(req, res, next) {
    const  user = req.user;
    console.log("AdminOnly Middleware - User Role:", user.role);
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }
  next();
}

module.exports = adminOnly;
