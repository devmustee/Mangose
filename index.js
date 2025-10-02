require("dotenv").config();
const mongoose = require("mongoose");

// Import functions
const createMany = require("./functions/createMany");
const findPeople = require("./functions/findPeople");
const classicUpdate = require("./functions/classicUpdate");
const updateWithFindOneAndUpdate = require("./functions/updateWithFindOneAndUpdate");
const deletePeople = require("./functions/deletePeople");
const chainQueries = require("./functions/chainQueries");

// Connect to DB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}, (err) => {
  if (err) return console.error("❌ Connection error:", err);
  console.log("✅ Connected to MongoDB");

  // Step 4: Create many
  createMany(function(err, createdDocs) {
    if (err) return end(err);

    // Step 5: Find people
    findPeople(createdDocs, function(err, john) {
      if (err) return end(err);

      // Step 6: Classic update
      classicUpdate(john._id, function(err, personName) {
        if (err) return end(err);

        // Step 7: Update with findOneAndUpdate
        updateWithFindOneAndUpdate(personName, function(err, updatedId) {
          if (err) return end(err);

          // Step 8: Delete
          deletePeople(updatedId, function(err) {
            if (err) return end(err);

            // Step 9: Chain queries
            chainQueries(function(err) {
              if (err) return end(err);
              end(); // success
            });
          });
        });
      });
    });
  });
});

// Helper to close DB connection
function end(err) {
  if (err) console.error("❌ Error:", err);
  mongoose.disconnect();
  console.log("🔌 Disconnected from MongoDB");
}
