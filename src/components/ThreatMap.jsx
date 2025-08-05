import React from "react";
import globe from "../assets/globe-placeholder.avif";

const ThreatMap = () => {
  return (
    <div className="bg-slate-900 rounded-xl p-4 shadow-md">
      <h2 className="text-lg font-semibold mb-2">Global Threat Zones</h2>
      <img src={globe} alt="Threat Map" className="w-full h-48 object-cover rounded" />
    </div>
  );
}

export default ThreatMap;