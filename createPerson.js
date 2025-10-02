// createPerson.js
const Person = require("./person");

// Create a new instance
const person = new Person({
  name: "Alice",
  age: 25,
  favoriteFoods: ["Pizza", "Pasta"]
});

// Save to DB
person.save(function(err, data) {
  if (err) return console.error(err);
  console.log("✅ Person saved:", data);
});
