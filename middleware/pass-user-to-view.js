const User = require('../models/user.js');

const passUserToView = async (req, res, next) => {
  res.locals.user = null;
  if (req.session && req.session.userId) {
    try {
      const user = await User.findById(req.session.userId);
      if (user) {
        req.session.user = user;
        res.locals.user = user;
      } else {
        req.session.user = null;
        res.locals.user = null;
      }
    } catch (err) {
      console.error('Error fetching user for view:', err);
      req.session.user = null;
      res.locals.user = null;
      req.session.destroy();
    }
  } else {
    req.session && (req.session.user = null);
    res.locals.user = null;
  }
  next();
};

module.exports = passUserToView;