import dotenv from "dotenv";
import connectDB from "./db/index.js";
import app from "./app.js";

dotenv.config({
  path: "./.env",
});
connectDB()
  .then(() => {
    console.log(
      "Database connection established. You can start the server now."
    );
    app.listen(process.env.PORT || 4000, () => {
      console.log(`Server is running on port ${process.env.PORT || 4000}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to the database:", error);
  });
