const Person = require("../person");

module.exports = function(personId, callback) {
  Person.findById(personId, function(err, person) {
    if (err) return callback(err);
    if (!person) return callback(new Error("Person not found"));

    person.favoriteFoods.push("hamburger");
    person.save(function(err, updatedPerson) {
      if (err) return callback(err);
      console.log("✅ Updated person (added hamburger):", updatedPerson);
      callback(null, person.name); // pass name forward
    });
  });
};
