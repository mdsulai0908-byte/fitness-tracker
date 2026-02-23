import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function Dashboard() {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("workouts")) || [];
    setWorkouts(stored);
  }, []);

  const totalCalories = workouts.reduce(
    (sum, w) => sum + Number(w.calories || 0),
    0
  );

  const totalDuration = workouts.reduce(
    (sum, w) => sum + Number(w.duration || 0),
    0
  );

  if (workouts.length === 0) {
    return (
      <div className="dashboard-container">
        <h2>Dashboard</h2>
        <p>No workout data available.</p>
      </div>
    );
  }

  const data = {
    labels: workouts.map((w) => w.name),
    datasets: [
      {
        label: "Calories Burned",
        data: workouts.map((w) => Number(w.calories)),
        backgroundColor: [
          "#4CAF50",
          "#2196F3",
          "#FF9800",
          "#E91E63",
          "#9C27B0",
        ],
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#333",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#333" },
        grid: { display: false },
      },
      y: {
        ticks: { color: "#333" },
        grid: { color: "#e0e0e0" },
      },
    },
  };

  return (
    <div className="dashboard-container">
      <h2>Dashboard Overview</h2>

      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Workouts</h3>
          <p>{workouts.length}</p>
        </div>

        <div className="summary-card">
          <h3>Total Calories</h3>
          <p>{totalCalories} kcal</p>
        </div>

        <div className="summary-card">
          <h3>Total Duration</h3>
          <p>{totalDuration} mins</p>
        </div>
      </div>

      <div className="chart-card">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}

export default Dashboard;