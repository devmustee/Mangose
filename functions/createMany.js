const Person = require("../person");

module.exports = function(callback) {
  const arrayOfPeople = [
    { name: "John", age: 30, favoriteFoods: ["Burger", "Fries"] },
    { name: "Mary", age: 22, favoriteFoods: ["Salad"] },
    { name: "Mike", age: 40, favoriteFoods: ["Burrito"] }
  ];

  Person.create(arrayOfPeople, function(err, people) {
    if (err) return callback(err);
    console.log("✅ People created:", people);
    callback(null, people); // pass created docs forward
  });
};
