import mongoose from 'mongoose';

let dbReady = false;

export const connectToDatabase = async (mongoUri) => {
  if (dbReady) return;

  try {
    await mongoose.connect(mongoUri);
    dbReady = true;
  } catch (error) {
    dbReady = false;
    throw error;
  }
};

export const isDbReady = () => dbReady;
