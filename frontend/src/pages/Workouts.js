import { useEffect, useState } from "react";

function Workouts() {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("workouts")) || [];
    setWorkouts(stored);
  }, []);

  const deleteWorkout = (id) => {
    const updated = workouts.filter((w) => w._id !== id);
    localStorage.setItem("workouts", JSON.stringify(updated));
    setWorkouts(updated);
  };

  return (
    <div className="container">
      <h2>Your Workouts</h2>

      {workouts.length === 0 && <p>No workouts added yet.</p>}

      {workouts.map((w) => (
        <div key={w._id} className="card">
          <h3>{w.name}</h3>
          <p>
            {w.duration} mins | {w.calories} kcal
          </p>
          <button onClick={() => deleteWorkout(w._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Workouts;