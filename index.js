import express from "express";
import connectDB from "./db/connectDB.js";
import dotenv from "dotenv";
import todoRoutes from "./routes/todoRoutes.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

connectDB();

app.use("/api",todoRoutes)


app.listen(PORT, () => {
  console.log(`Server is listening on port:- ${PORT}`);
});
