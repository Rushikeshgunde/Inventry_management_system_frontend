import {
  FaBoxOpen,
  FaExclamationTriangle,
  FaDollarSign,
  FaShoppingCart,
} from "react-icons/fa";
import "../../../style/KPICards.css";

const cards = [
  {
    title: "Total Products",
    value: 120,
    icon: <FaBoxOpen />,
    bg: "blue",
  },
  {
    title: "Low Stock Items",
    value: 8,
    icon: <FaExclamationTriangle />,
    bg: "orange",
  },
  {
    title: "Total Stock Value",
    value: "$45,300",
    icon: <FaDollarSign />,
    bg: "green",
  },
  {
    title: "Out of Stock",
    value: 3,
    icon: <FaShoppingCart />,
    bg: "brown",
  },
];

export default function KPICards() {
  return (
    <div className="inventory-wrapper">
      <h2 className="inventory-title">
        Smart Inventory Management
      </h2>

      <div className="inventory-grid">
        {cards.map((item, index) => (
          <div className="inventory-card" key={index}>
            <div className={`icon-box ${item.bg}`}>
              {item.icon}
            </div>

            <div className="card-info">
              <p className="card-title">{item.title}</p>
              <h3 className="card-value">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
