const express = require('express');
const router = express.Router();
const Ingredient = require('../models/ingredient.js');

// GET /ingredients
router.get('/', async (req, res) => {
  try {
    const ingredients = await Ingredient.find({});
    res.render('ingredients/index.ejs', { ingredients });
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
});

// POST /ingredients
router.post('/', async (req, res) => {
  try {
    const newIngredient = new Ingredient(req.body);
    await newIngredient.save();
    res.redirect('/ingredients');
  } catch (err) {
    console.error(err);
   
    res.redirect('/ingredients');
  }
});

module.exports = router;