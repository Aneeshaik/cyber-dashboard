import React from "react";

const BusinessMetric = () => {
  const preventedCost = 1.2; // in Lakh ₹ (example estimate)

  return (
    <div className="bg-slate-900 rounded-xl p-4 shadow-md">
      <h2 className="text-lg font-semibold mb-2">Security ROI Insights</h2>
      <p className="text-sm text-gray-700">
        Based on average breach costs, this week’s threat prevention may have saved the business an estimated <span className="text-green-600 font-bold">₹{preventedCost}L</span> in potential losses.
      </p>
    </div>
  );
}

export default BusinessMetric;