const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

mongoose.connect("mongodb+srv://admin:admin@b561-ramos.nrkojoy.mongodb.net/?retryWrites=true&w=majority&appName=B561-Ramos", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const workoutRoutes = require("./routes/workout");
const userRoutes = require("./routes/user");

app.use("/workouts", workoutRoutes);
app.use("/users", userRoutes);

app.listen(4000, () => {
  console.log("API is now online on port 4000");
});

module.exports = { app, mongoose };
