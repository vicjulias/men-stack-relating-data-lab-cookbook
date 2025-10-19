const express = require('express');
const router = express.Router();
const User = require('../models/user.js');

// GET /auth/signup
router.get('/signup', (req, res) => {
  res.render('auth/signup.ejs', {
    errors: req.session.errors,
  });
  req.session.errors = null;
});

// POST /auth/signup
router.post('/signup', async (req, res) => {
  try {
    const existingUser = await User.findOne({ username: req.body.username });
    if (existingUser) {
      req.session.errors = ['That username is already in use.'];
      return res.redirect('/auth/signup');
    }
    const user = await User.create(req.body);
    req.session.userId = user._id; 
    res.redirect('/recipes'); 
  } catch (err) {
    console.error(err);
    req.session.errors = ['An error occurred. Please try again.'];
    res.redirect('/auth/signup');
  }
});

// GET /auth/login
router.get('/login', (req, res) => {
  res.render('auth/login.ejs', {
    errors: req.session.errors,
  });
  req.session.errors = null;
});

// POST /auth/login
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user) {
      req.session.errors = ['Invalid credentials.'];
      return res.redirect('/auth/login');
    }

    const isMatch = await user.verifyPassword(req.body.password);
    if (!isMatch) {
      req.session.errors = ['Invalid credentials.'];
      return res.redirect('/auth/login');
    }

    req.session.userId = user._id; 
    res.redirect('/recipes'); 
  } catch (err) {
    console.error(err);
    req.session.errors = ['An error occurred. Please try again.'];
    res.redirect('/auth/login');
  }
});


// GET /auth/sign-out (for navbar compatibility)
router.get('/sign-out', (req, res) => {
  console.log('Sign-out route hit');
  req.session.destroy(() => {
    res.redirect('/auth/login');
  });
});

module.exports = router;