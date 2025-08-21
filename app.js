const express = require('express'); 
const bodyParser = require('body-parser'); 
const mongoose = require('mongoose'); 
const ejs = require('ejs');
const app = express(); 
app.use(bodyParser.urlencoded({ extended: true })); 
app.set('view engine', 'ejs'); 
app.set('views', __dirname + '/views'); 
mongoose.connect('mongodb://localhost:27017/securin', { useNewUrlParser: true, useUnifiedTopology: true }) 
 .then(() => console.log('MongoDB connected successfully')) 
 .catch(err => console.error('MongoDB connection error:', err)); 
const recipeSchema = new mongoose.Schema({
Continent: String,
cuisine: String,
rating: Number,
});
const recipe = mongoose.model("recipe", recipeSchema);
app.get("/", async (req, res) => {
try {
const recipes = await recipe.find();
res.render("index", { recipeList: recipes});
} catch (err) {
console.error(err);
res.status(500).send("Internal Server Error");
}
});
app.post("/search", async (req, res) => {
try {
const { cuisine } = req.body;
res.redirect("/");
} catch (err) {
console.error(err);
res.status(500).send("Error adding exam");
}
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));