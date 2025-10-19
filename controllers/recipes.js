const express = require('express');
const router = express.Router();
const User = require('../models/user.js');
const Recipe = require('../models/recipe.js');
const Ingredient = require('../models/ingredient.js');

// Index 
router.get('/', async (req, res) => {
  try {
    const recipes = await Recipe.find({ owner: req.session.user._id });
    res.render('recipes/index.ejs', { recipes });
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
});

// Get new
router.get('/new', async (req, res) => {
  try {
    const ingredients = await Ingredient.find({});
    res.render('recipes/new.ejs', { ingredients });
  } catch (err) {
    console.error(err);
    res.redirect('/recipes');
  }
});

// Create 
router.post('/', async (req, res) => {
  try {
    const newRecipe = new Recipe({
      name: req.body.name,
      instructions: req.body.instructions,
      owner: req.session.user._id,
      ingredients: req.body.ingredients || [],
    });
    await newRecipe.save();
    // Also update the user's recipes array
    const user = await User.findById(req.session.user._id);
    user.recipes.push(newRecipe._id);
    await user.save();
    res.redirect('/recipes');
  } catch (err) {
    console.error(err);
    res.redirect('/recipes/new');
  }
});

// Show 
router.get('/:recipeId', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.recipeId).populate('ingredients');
    res.render('recipes/show.ejs', { recipe });
  } catch (err) {
    console.error(err);
    res.redirect('/recipes');
  }
});

// Render the form to edit an existing recipe.
router.get('/:recipeId/edit', async (req, res) => {
  try {
    const recipeToEdit = await Recipe.findById(req.params.recipeId).populate('ingredients');
    const allIngredients = await Ingredient.find({});
    if (recipeToEdit.owner.equals(req.session.user._id)) {
      res.render('recipes/edit.ejs', {
        recipe: recipeToEdit,
        ingredients: allIngredients,
      });
    } else {
      res.redirect('/recipes');
    }
  } catch (err) {
    console.error(err);
    res.redirect('/recipes');
  }
});

// Update an existing recipe.
router.put('/:recipeId', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.recipeId);
    if (recipe.owner.equals(req.session.user._id)) {
      recipe.name = req.body.name;
      recipe.instructions = req.body.instructions;
      recipe.ingredients = req.body.ingredients || [];
      await recipe.save();
      res.redirect(`/recipes/${recipe._id}`);
    } else {
      res.redirect('/recipes');
    }
  } catch (err) {
    console.error(err);
    res.redirect(`/recipes/${req.params.recipeId}/edit`);
  }
});

// Delete a recipe.
router.delete('/:recipeId', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.recipeId);
    if (recipe.owner.equals(req.session.user._id)) {
      await Recipe.deleteOne({ _id: req.params.recipeId });
      // Remove the recipe from the user's recipes array
      const user = await User.findById(req.session.user._id);
      user.recipes.pull(req.params.recipeId);
      await user.save();
    }
    res.redirect('/recipes');
  } catch (err) {
    console.error(err);
    res.redirect('/recipes');
  }
});

module.exports = router;