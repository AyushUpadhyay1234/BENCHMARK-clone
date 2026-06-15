import "./App.css";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import BenchmarkTable from "./components/BenchmarkTable";
import PerformanceChart from "./components/PerformanceChart";

import { benchmarkData } from "./data/benchmarkData";

function App() {
  const maxThroughput = Math.max(
    ...benchmarkData.map((item) => item.throughput)
  );

  const minLatency = Math.min(
    ...benchmarkData.map((item) => item.latency)
  );

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="dashboard">
        <Header />

        <div className="cards">
          <StatCard
            title="Max Throughput"
            value={`${maxThroughput} M msg/s`}
          />

          <StatCard
            title="Best Latency"
            value={`${minLatency} ms`}
          />

          <StatCard
            title="Total Benchmarks"
            value={benchmarkData.length}
          />

          <StatCard
            title="Active Frameworks"
            value="4"
          />
        </div>

        <div className="top-performer">
          <h2>🏆 Top Performer</h2>

          <h3>Apache Iggy</h3>

          <p>
            Throughput: <strong>5.8 M msg/s</strong>
          </p>

          <p>
            Latency: <strong>1.2 ms</strong>
          </p>
        </div>

        <PerformanceChart data={benchmarkData} />

        <BenchmarkTable data={benchmarkData} />
      </main>
    </div>
  );
}

export default App;