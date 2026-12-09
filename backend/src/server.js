import { envs } from "./config/envs.config.js";
import { connectToMongoDB } from "./config/db.js";
import app from "./app.js";

async function startServer() {
  const port = envs.port;
  try {
    await connectToMongoDB();
    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  } catch (error) {
    throw error;
  }
}

startServer();
