import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import predictions from "../data/predictions.json";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

const PredictedChart = () => {
  const data = {
    labels: predictions.map((p) => p.day),
    datasets: [
      {
        label: "Predicted Attacks",
        data: predictions.map((p) => p.value),
        fill: false,
        borderColor: "#ef4444",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="bg-slate-900 rounded-xl p-4 shadow-md">
      <h2 className="text-lg font-semibold mb-2">Predicted Attack Timeline</h2>
      <Line data={data} />
    </div>
  );
}

export default PredictedChart;
