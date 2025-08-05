import React from "react";
import devices from "../data/devices.json";

const DeviceTable = () => {
  return (
    <div className="bg-slate-900 rounded-xl p-4 shadow-md">
      <h2 className="text-lg font-semibold mb-2">Anomaly Devices</h2>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b">
            <th>IP</th>
            <th>Activity</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((device, idx) => (
            <tr key={idx} className="border-b">
              <td>{device.ip}</td>
              <td>{device.activity}</td>
              <td>{device.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DeviceTable;
