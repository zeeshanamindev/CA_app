import mongoose from "mongoose";

let connectionPromise;

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (connectionPromise) return connectionPromise;

  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) throw new Error("MONGO_URI is not configured");

  connectionPromise = mongoose
    .connect(mongoUri)
    .then(() => {
      console.log("MongoDB Atlas connected");
      return mongoose.connection;
    })
    .catch((err) => {
      connectionPromise = undefined;
      throw err;
    });

  return connectionPromise;
};
