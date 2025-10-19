
require('dotenv').config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const session = require('express-session');
const authController = require('./controllers/auth.js');
const recipesController = require('./controllers/recipes.js');
const ingredientsController = require('./controllers/ingredients.js');
const usersController = require('./controllers/users.js');
const foodsController = require('./controllers/foods.js');
const isSignedIn = require('./middleware/is-signed-in.js');
const passUserToView = require('./middleware/pass-user-to-view.js');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cookbook';

mongoose.connect(MONGO_URI);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
}));
app.use(passUserToView);

// Routes

app.use('/auth', authController);
app.use(isSignedIn);
app.use('/users/:userId/foods', foodsController);
app.use('/recipes', recipesController);
app.use('/ingredients', ingredientsController);
app.use('/users', usersController);


app.get('/', (req, res) => {
  res.render('index.ejs');
});

const PORT = process.env.PORT || 4500;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

