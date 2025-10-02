const Person = require("../person");

module.exports = function(personId, callback) {
  Person.findByIdAndRemove(personId, function(err, removedDoc) {
    if (err) return callback(err);
    console.log("✅ Removed by ID:", removedDoc);

    Person.remove({ name: "Mary" }, function(err, result) {
      if (err) return callback(err);
      console.log("✅ Delete result (Marys):", result);
      callback(null); // done, move to next
    });
  });
};
