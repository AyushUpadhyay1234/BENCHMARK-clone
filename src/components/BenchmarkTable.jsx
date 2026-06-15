function BenchmarkTable({ data }) {
  return (
    <>
      <h2 className="tableTitle">Benchmark Results</h2>

      <table>
        <thead>
          <tr>
            <th>Framework</th>
            <th>Throughput (M msg/s)</th>
            <th>Latency (ms)</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.name}>
              <td>{item.name}</td>
              <td>{item.throughput}</td>
              <td>{item.latency}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default BenchmarkTable;