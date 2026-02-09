import { BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,PieChart,Pie,Cell,Legend,} from "recharts";

import "../../../style/charts.css";

const COLORS = ["#2563eb", "#10b981", "#f59e0b", "#8b5cf6"];

export default function Charts() {
  const topProducts = [
    { name: "Product A", sold: 5 },
    { name: "Product B", sold: 4 },
    { name: "Product C", sold: 3 },
    { name: "Product D", sold: 2 },
    { name: "Product E", sold: 1 },
  ];

  const data = [
    { name: "Electronics", value: 40 },
    { name: "Groceries", value: 25 },
    { name: "Clothing", value: 20 },
    { name: "Others", value: 15 },
  ];

  const lowStock = [
    { name: "Product A", stock: 5, reorder: 10 },
    { name: "Product Y", stock: 3, reorder: 8 },
    { name: "Product Z", stock: 0, reorder: 5 },
  ];

  const recentActivity = [
    { name: "Product A", type: "Stock In", qty: 20, date: "2023-05-01" },
    { name: "Product B", type: "Stock Out", qty: 15, date: "2023-04-28" },
    { name: "Product C", type: "Stock In", qty: 50, date: "2023-04-25" },
    { name: "Product Y", type: "Stock Out", qty: 5, date: "2023-04-24" },
  ];

  return (
    <div className="dashboard-grid">
      {/* Top Selling Products */}
      <div className="card">
        <h3>Top Selling Products</h3>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={topProducts}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="sold" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>

{/*--------------------- Low Stock Alerts-------------------------------------------------------- */}
      <div className="card">
        <h3>Low Stock Alerts</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Current Stock</th>
              <th>Reorder Level</th>
            </tr>
          </thead>
          <tbody>
            {lowStock.map((item, i) => (
              <tr key={i} className={item.stock === 0 ? "danger" : ""}>
                <td>{item.name}</td>
                <td>{item.stock}</td>
                <td>{item.reorder}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="alert-text">⚠ Out of Stock!</p>
      </div>
{/* -------------------------------------------------------------------------------------------- */}
      {/* Stock Distribution */}
      <div className="sd-card">
      <h3 className="sd-title">Stock Distribution</h3>

      <div className="sd-content">
        {/* Pie Chart */}
        <ResponsiveContainer width={200} height={150}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              // innerRadius={45}
              outerRadius={75}
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="sd-legend">
          {data.map((item, index) => (
            <div className="legend-item" key={index}>
              <span
                className="legend-color"
                style={{ background: COLORS[index] }}
              />
              <span className="legend-text">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

      {/* Recent Stock Activity */}
      <div className="card-4">
        <h3>Recent Stock Activity</h3>
        <table className="table-4">
          <thead>
            <tr>
              <th>Product</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {recentActivity.map((item, i) => (
              <tr key={i}>
                <td>{item.name}</td>
                <td className={item.type === "Stock In" ? "in" : "out"}>
                  {item.type}
                </td>
                <td>{item.qty}</td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
