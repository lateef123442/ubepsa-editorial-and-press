import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // These options are no longer needed in Mongoose 6+
      // but keeping for backwards compatibility
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    
    // Create indexes
    await createIndexes();
    
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

const createIndexes = async () => {
  try {
    // Import models to ensure indexes are created
    const { default: User } = await import('../models/User.js');
    const { default: Article } = await import('../models/Article.js');
    const { default: Category } = await import('../models/Category.js');
    const { default: Gallery } = await import('../models/Gallery.js');
    
    await User.createIndexes();
    await Article.createIndexes();
    await Category.createIndexes();
    await Gallery.createIndexes();
    
    console.log('✅ Database indexes created');
  } catch (error) {
    console.error('❌ Index creation error:', error.message);
  }
};

export default connectDB;
