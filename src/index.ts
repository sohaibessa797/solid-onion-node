import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./infrastructure/database/connection";
import userRoutes from "./presentation/routes/UserRoutes";
import { errorHandler } from "./presentation/middlewares/errorHandler";

dotenv.config();
const app = express();
app.use(express.json());

app.use("/api/users", userRoutes);
app.use(errorHandler);


const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`✅ Server running on http://localhost:${PORT}`)
  );
});
