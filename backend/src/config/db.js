import { envs } from "./envs.config.js";
import mongoose from "mongoose";

export async function connectToMongoDB() {
  try {
    await mongoose.connect(envs.mongoDBUri);
    console.log("You successfully connected to MongoDB!");
    return mongoose;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await mongoose.connection.close();
}
