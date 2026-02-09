// export default function Notification({ count = 3 }) {
//   return (
//     <div style={styles.wrapper}>
//       🔔
//       {count > 0 && <span style={styles.badge}>{count}</span>}
//     </div>
//   );
// }

// const styles = {
//   wrapper: {
//     position: "relative",
//     fontSize: "20px",
//     cursor: "pointer",
//   },
//   badge: {
//     position: "absolute",
//     top: "-6px",
//     right: "-6px",
//     background: "red",
//     color: "#fff",
//     borderRadius: "50%",
//     fontSize: "10px",
//     padding: "2px 6px",
//   },
// };


// -=========================================================================================================

import { useState, useEffect, useRef } from "react";
import "../../style/Notification.css";

// ============================================================
// TODO: replace this dummy data with your real API call
// e.g.  const data = await fetchNotifications();
// ============================================================
const DUMMY_NOTIFICATIONS = [
  { id: 1, icon: "📦", title: "Low stock – Wireless Mouse", message: "Only 4 units left.", time: "2 min ago", read: false },
  { id: 2, icon: "🛒", title: "New order #2847",            message: "Alice ordered 3× USB-C Hub.", time: "18 min ago", read: false },
  { id: 3, icon: "📦", title: "Out of stock – HDMI Cable",  message: "Last unit sold.",           time: "1 hr ago",   read: false },
  { id: 4, icon: "⚙️", title: "Backup completed",           message: "Nightly backup finished.", time: "2 hr ago",   read: true  },
  { id: 5, icon: "🛒", title: "Order #2844 shipped",        message: "ETA 3 business days.",     time: "3 hr ago",   read: true  },
];

export default function Notification() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen]                   = useState(false);
  const wrapperRef                        = useRef(null);

  // ============================================================
  // API: fetch notifications on mount
  // Replace this useEffect body with your real API call
  // e.g.  const res = await axios.get("/api/notifications");
  //       setNotifications(res.data);
  // ============================================================
  useEffect(() => {
    setNotifications(DUMMY_NOTIFICATIONS);
  }, []);

  // close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ============================================================
  // API: mark a single notification as read
  // Replace with your real API call before updating local state
  // e.g.  await axios.patch(`/api/notifications/${id}`, { read: true });
  // ============================================================
  function markRead(id) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  // ============================================================
  // API: mark all notifications as read
  // Replace with your real API call before updating local state
  // e.g.  await axios.patch("/api/notifications/read-all");
  // ============================================================
  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  // derived
  const unreadCount = notifications.filter((n) => !n.read).length;

  // ── render ──
  return (
    <div className="notification-wrapper" ref={wrapperRef}>

      {/* ── 1. Bell icon ── */}
      <div className="notification-bell" onClick={() => setOpen(!open)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>

        {/* ── 2. Notification count badge ── */}
        {unreadCount > 0 && (
          <span className="notification-badge">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </div>

      {/* ── 3. Dropdown list ── */}
      <div className={`notification-dropdown ${open ? "open" : ""}`}>

        {/* header */}
        <div className="notification-dropdown-header">
          <h4>Notifications</h4>
          {unreadCount > 0 && (
            <button className="notification-mark-read" onClick={markAllRead}>
              Mark all read
            </button>
          )}
        </div>

        {/* list */}
        <ul className="notification-list">
          {notifications.length === 0 ? (
            <li className="notification-empty">No notifications</li>
          ) : (
            notifications.map((n) => (
              <li
                key={n.id}
                className={`notification-item ${!n.read ? "unread" : ""}`}
                onClick={() => markRead(n.id)}
              >
                <div className="notification-icon">{n.icon}</div>

                <div className="notification-text">
                  <div className="notification-title">{n.title}</div>
                  <div className="notification-message">{n.message}</div>
                  <div className="notification-time">{n.time}</div>
                </div>

                {!n.read && <div className="notification-dot" />}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}