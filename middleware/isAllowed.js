const isAllowed = async (req, res, next) => {
  if (req.user.role !== "admin" || req.user.role !== "hr")
    return res.status(403).json({
      message: "You are not authorized to creat, edit, view employees",
    });

  next();
};

module.exports = isAllowed;
