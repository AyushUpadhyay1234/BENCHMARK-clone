import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Iggy</h2>

      <ul>
        <li className="active">Overview</li>
        <li>Producer</li>
        <li>Consumer</li>
        <li>Latency</li>
        <li>Throughput</li>
      </ul>
    </aside>
  );
}

export default Sidebar;