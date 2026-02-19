const mongoose = require("mongoose");
require("dotenv").config();

// Database connection URL
const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/test";

async function cleanupDatabase() {
  try {
    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");

    // Drop the problematic index from users collection
    const collection = mongoose.connection.collection("users");
    
    try {
      await collection.dropIndex("username_1");
      console.log("✅ Dropped username_1 index");
    } catch (error) {
      if (error.code === 27) {
        console.log("⚠️  username_1 index doesn't exist (already dropped)");
      } else {
        throw error;
      }
    }

    // Alternative: Drop entire collection if you want a fresh start
    // await mongoose.connection.collection("users").drop();
    // console.log("✅ Dropped users collection");

    console.log("✅ Database cleanup completed");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error during cleanup:", error.message);
    process.exit(1);
  }
}

cleanupDatabase();
