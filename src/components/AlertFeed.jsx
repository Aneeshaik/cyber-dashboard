import React from "react";
import alerts from "../data/alerts.json";

const AlertFeed = () => {
  return (
    <div className="bg-slate-900 rounded-xl p-4 shadow-md">
      <h2 className="text-lg font-semibold mb-2">Live Threat Alerts</h2>
      <ul className="space-y-2 max-h-64 overflow-y-auto">
        {alerts.map((alert, idx) => (
          <li key={idx} className="border-l-4 border-red-500 pl-2 text-sm">
            {alert.message} <span className="text-gray-400">– {alert.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AlertFeed;
