const express = require('express');
const router = express.Router();
const User = require('../models/user.js');
const Recipe = require('../models/recipe.js');

// Index route for all users 
router.get('/', async (req, res) => {
  try {
    const allUsers = await User.find({});
    res.render('users/index.ejs', { users: allUsers });
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
});

// Show another user's pantry
router.get('/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    res.render('users/show.ejs', { user, pantry: user.pantry });
  } catch (err) {
    console.error(err);
    res.redirect('/users');
  }
});

module.exports = router;