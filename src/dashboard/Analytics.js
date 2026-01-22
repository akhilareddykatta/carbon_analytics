import { Pie } from "react-chartjs-2";
import "chart.js/auto";

function Analytics({ data }) {
  const chartData = {
    labels: ["Electricity", "Transport", "Gas", "Waste"],
    datasets: [
      {
        data: [
          data.electricity,
          data.transport,
          data.gas,
          data.waste
        ],
      },
    ],
  };

  return (
    <div style={{ width: "300px", marginTop: "20px" }}>
      <Pie data={chartData} />
    </div>
  );
}

export default Analytics;
