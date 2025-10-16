const Workout = require("../models/Workout");


exports.addWorkout = async (req, res) => {
  try {
    const { name, duration, status } = req.body;

    const workout = new Workout({
      name,
      duration,
      status,
      user: req.userId
    });

    await workout.save();
    res.status(201).json({ message: "Workout created", workout });
  } catch (err) {
    res.status(500).json({ message: "Error creating workout", error: err.message });
  }
};


exports.getMyWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.userId });
    res.status(200).json(workouts);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving workouts", error: err.message });
  }
};

exports.updateWorkout = async (req, res) => {
  try {
    const { id } = req.params;
    const workout = await Workout.findOne({ _id: id, user: req.userId });

    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }

    const { name, duration, status } = req.body;

    if (name) workout.name = name;
    if (duration) workout.duration = duration;
    if (status) workout.status = status;

    await workout.save();
    res.status(200).json({ message: "Workout updated", workout });
  } catch (err) {
    res.status(500).json({ message: "Error updating workout", error: err.message });
  }
};

exports.deleteWorkout = async (req, res) => {
  try {
    const { id } = req.params;

    const workout = await Workout.findOneAndDelete({ _id: id, user: req.userId });

    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }

    res.status(200).json({ message: "Workout deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting workout", error: err.message });
  }
};

exports.completeWorkoutStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const workout = await Workout.findOne({ _id: id, user: req.userId });
    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }

    workout.status = "complete";
    await workout.save();

    res.status(200).json({ message: "Workout status marked as complete", workout });
  } catch (err) {
    res.status(500).json({ message: "Error updating workout status", error: err.message });
  }
};
