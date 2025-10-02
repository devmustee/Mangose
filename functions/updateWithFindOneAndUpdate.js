const Person = require("../person");

module.exports = function(personName, callback) {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    function(err, updatedDoc) {
      if (err) return callback(err);
      console.log("✅ Updated age with findOneAndUpdate:", updatedDoc);
      callback(null, updatedDoc ? updatedDoc._id : null);
    }
  );
};
