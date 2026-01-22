import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { calculateCarbon } from "../services/carbonService";
import { getRecommendations } from "../services/recommendationService";
import Analytics from "./Analytics";

function Dashboard() {
  const { logout } = useContext(AuthContext);
  const [data, setData] = useState({
    electricity: 0,
    transport: 0,
    gas: 0,
    waste: 0,
  });
  const [result, setResult] = useState(null);
  const [tips, setTips] = useState([]);

  const calculate = () => {
    const total = calculateCarbon(data);
    setResult(total.toFixed(2));
    setTips(getRecommendations(data));
  };

  return (
    <div className="container mt-4">
      <h2>Carbon Footprint Dashboard</h2>

      <input className="form-control mt-2" placeholder="Electricity (kWh)"
        onChange={(e) => setData({ ...data, electricity: e.target.value })} />

      <input className="form-control mt-2" placeholder="Transport (km)"
        onChange={(e) => setData({ ...data, transport: e.target.value })} />

      <input className="form-control mt-2" placeholder="Gas (hours)"
        onChange={(e) => setData({ ...data, gas: e.target.value })} />

      <input className="form-control mt-2" placeholder="Waste (kg)"
        onChange={(e) => setData({ ...data, waste: e.target.value })} />

      <button className="btn btn-success mt-3" onClick={calculate}>
        Calculate
      </button>

      {result && (
        <>
          <h4 className="mt-3">Total Emission: {result} kg CO₂</h4>
          <Analytics data={data} />

          <h5 className="mt-3">Recommendations</h5>
          <ul>
            {tips.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </>
      )}

      <button className="btn btn-danger mt-4" onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
