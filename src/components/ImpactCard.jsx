import React from "react";

const ImpactCard = () => {
  const impacts = [
    { title: "Firewall Breach", risk: "High", impact: "Data Loss" },
    { title: "Malware Spread", risk: "Medium", impact: "Slowdowns" },
    { title: "Phishing Risk", risk: "Low", impact: "Credential Leak" },
  ];

  return (
    <div className="bg-slate-900 rounded-xl p-4 shadow-md">
      <h2 className="text-lg font-semibold mb-2">Threat Impact Estimator</h2>
      <div className="space-y-2">
        {impacts.map((item, idx) => (
          <div key={idx} className="border p-2 rounded flex justify-between">
            <span>{item.title}</span>
            <span className="text-sm text-gray-500">{item.risk} – {item.impact}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImpactCard;