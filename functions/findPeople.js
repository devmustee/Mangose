const Person = require("../person");

module.exports = function(createdDocs, callback) {
  Person.find({ name: "John" }, function(err, people) {
    if (err) return callback(err);
    console.log("✅ Found people (name=John):", people);

    Person.findOne({ favoriteFoods: "Burrito" }, function(err, person) {
      if (err) return callback(err);
      console.log("✅ Found one who likes Burrito:", person);

      const mike = createdDocs.find(p => p.name === "Mike");
      if (!mike) return callback(new Error("Mike not found"));

      Person.findById(mike._id, function(err, personById) {
        if (err) return callback(err);
        console.log("✅ Found by ID (Mike):", personById);

        const john = createdDocs.find(p => p.name === "John");
        callback(null, john); // pass John's id forward
      });
    });
  });
};
