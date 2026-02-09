import { useRef, useEffect, useState } from "react";
import { getStockHistory } from "../../../api/stock.api";
import { formatDate } from "../../../util/formatDate";
import "../../../style/StockHistory.css";

export default function StockHistory() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  const printRef=useRef();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    await getStockHistory();
  };

  const history = [
    {
      _id: "1",
      productName: "Product A",
      type: "IN",
      quantity: 100,
      reason: "Initial Stock",
      createdAt: "2024-06-01T10:00:00Z",
    },
    {
      _id: "2",
      productName: "Product B",
      type: "OUT",
      quantity: 20,
      reason: "Sold",
      createdAt: "2024-06-02T12:30:00Z",
    },
    {
      _id: "3",
      productName: "Product C",
      type: "IN",
      quantity: 50,
      reason: "Received from Supplier",
      createdAt: "2024-06-03T14:15:00Z",
    },
     {
      _id: "4",
      productName: "Product D",
      type: "OUT",
      quantity: 10,
      reason: "Damaged",
      createdAt: "2024-06-04T09:00:00Z",
    },
    {
      _id: "5",
      productName: "Product E",
      type: "IN",
      quantity: 70,
      reason: "New Stock",
      createdAt: "2024-06-05T11:20:00Z",
    },
    {
      _id: "6",
      productName: "Product F",
      type: "OUT",
      quantity: 15,
      reason: "Sold",
      createdAt: "2024-06-06T16:45:00Z",
    },
      {
      _id: "7",
      productName: "Product G",
      type: "IN",
      quantity: 30,
      reason: "Received from Supplier",
      createdAt: "2024-06-07T13:10:00Z",
    },
     {
      _id: "8", 
      productName: "Product H",
      type: "OUT",
      quantity: 5,
      reason: "Damaged",
      createdAt: "2024-06-08T08:30:00Z",
    },
    {
      _id: "9",
      productName: "Product I",
      type: "IN",
      quantity: 80,
      reason: "New Stock",
      createdAt: "2024-06-09T10:50:00Z",
    },
    {
      _id: "10",
      productName: "Product J",
      type: "OUT",
      quantity: 25,
      reason: "Sold",
      createdAt: "2024-06-10T15:00:00Z",
    }
  ];

  /* 🔍 Search logic */
  const filteredHistory = history.filter((h) =>
    h.productName.toLowerCase().includes(search.toLowerCase()) ||
    h.reason.toLowerCase().includes(search.toLowerCase())
  );

  /* 📄 Pagination */
  const totalPages = Math.ceil(filteredHistory.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedData = filteredHistory.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  /* 🖨️ Print ALL pages */
  const handlePrint = () => {
    const originalContent = document.body.innerHTML;
    const printContent = printRef.current.innerHTML;

    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  return (
    <div className="stockhistory">
      <h2 className="stockhistory-title">Stock History</h2>

      
      <div className="stockhistory-content">
        {/* Search */}
        <div className="stockhistory-search">
        <input
          type="text"
          placeholder="Search by product or reason..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      <button onClick={handlePrint}>🖨️ Print</button>

      </div >

      {/* Printable Area */}
      <div ref={printRef}>
        <table className="stockhistory-table">
          <thead>
            <tr>
              <th>Sr.No</th>
              <th>Product</th>
              <th>Type</th>
              <th>Qty</th>
              <th>Reason</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((h, index) => (
              <tr key={h._id || index}>
                <td>{star - index}</td>
                <td>{h.productName}</td>

                <td>
                  <span
                    className={`stockhistory-type ${
                      h.type === "IN"
                        ? "stockhistory-in"
                        : "stockhistory-out"
                    }`}
                  >
                    {h.type}
                  </span>
                </td>

                <td>{h.quantity}</td>
                <td>{h.reason}</td>
                <td>{formatDate(h.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Prev
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
      </div>
    </div>
  );
}
