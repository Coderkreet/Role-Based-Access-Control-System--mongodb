const mongoose = require('mongoose');

/**
 * Connect to MongoDB database
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

    // Drop problematic indexes from existing collections
    try {
      const usersCollection = mongoose.connection.collection('users');
      const indexes = await usersCollection.getIndexes();
      
      if (indexes.username_1) {
        await usersCollection.dropIndex('username_1');
        console.log('✅ Dropped problematic username_1 index');
      }
    } catch (indexError) {
      // Index might not exist, which is fine
      console.log('⚠️ No problematic indexes found');
    }

    mongoose.connection.on('error', err => {
      console.error('❌ MongoDB error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️ MongoDB disconnected');
    });

    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('🔌 MongoDB closed');
      process.exit(0);
    });

  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = { connectDB };
