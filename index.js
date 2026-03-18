import express from "express";
import mongoose from "mongoose";
import studentRouter from "./routers/studentRouter.js";
import userRounter from "./routers/userRouter.js";
import authenticateUser from "./middlewares/authentication.js";
import productRouter from "./routers/productRouter.js";

const app = express();
const mongoURI =
  "mongodb+srv://admin:admin@cluster0.twovecv.mongodb.net/iComputers?appName=Cluster0";

mongoose.connect(mongoURI).then(() => {
  console.log("Connected to MongoDB");
});

app.use(express.json());
app.use(authenticateUser);
app.use("/students", studentRouter);
app.use("/users", userRounter);
app.use("/products", productRouter);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
