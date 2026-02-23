import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddWorkout() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!form.name || !form.duration || !form.calories) {
      alert("Please fill all fields");
      return;
    }

    const existing = JSON.parse(localStorage.getItem("workouts")) || [];

    const newWorkout = {
      _id: Date.now(),
      name: form.name,
      duration: form.duration,
      calories: form.calories,
    };

    localStorage.setItem("workouts", JSON.stringify([...existing, newWorkout]));

    navigate("/workouts");
  };

  return (
    <div className="form">
      <h2>Add Workout</h2>

      <input
        placeholder="Workout Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Duration"
        onChange={(e) => setForm({ ...form, duration: e.target.value })}
      />

      <input
        placeholder="Calories"
        onChange={(e) => setForm({ ...form, calories: e.target.value })}
      />

      <button onClick={handleSubmit}>Add Workout</button>
    </div>
  );
}

export default AddWorkout;