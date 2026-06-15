import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function PerformanceChart({ data }) {
  return (
    <div
      style={{
        width: "100%",
        height: 350,
        background: "#1f2937",
        borderRadius: "10px",
        padding: "20px",
        marginBottom: "40px",
      }}
    >
      <h2>Throughput Comparison</h2>

      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar
  dataKey="throughput"
  fill="#3b82f6"
  radius={[8, 8, 0, 0]}
/>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PerformanceChart;