import React from "react";
import Header from "./components/Header";
import ThreatMap from "./components/ThreatMap";
import ImpactCard from "./components/ImpactCard";
import DeviceTable from "./components/DeviceTable";
import PredictedChart from "./components/PredictedChart";
import AlertFeed from "./components/AlertFeed";
import BusinessMetric from "./components/BusinessMetric";

function App() {
  return (
    <div className="bg-slate-700 min-h-screen font-sans">
      <Header /> 
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <ThreatMap />
        <ImpactCard />
        <DeviceTable />
        <PredictedChart />
      </div>
      <div className="px-4 py-1 flex flex-col gap-3 pb-3">
        <BusinessMetric />
        <AlertFeed />
      </div>
    </div>
  );
}

export default App;