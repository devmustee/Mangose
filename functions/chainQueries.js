const Person = require("../person");

module.exports = function(callback) {
  Person.find({ favoriteFoods: "Burrito" })
    .sort({ name: 1 })
    .limit(2)
    .select("-age")
    .exec(function(err, data) {
      if (err) return callback(err);
      console.log("✅ Chained query result:", data);
      callback(null);
    });
};
