const mongoose = require("mongoose");

// Define Schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String]
});

// Export Model
const Person = mongoose.model("Person", personSchema);
module.exports = Person;
