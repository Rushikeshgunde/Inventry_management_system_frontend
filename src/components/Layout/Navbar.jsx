import Notification from "../common/Notification";
import Avatar from "../common/Avatar.jsx";   
import "../../style/App.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <input
        type="text"
        placeholder="Search..."
        className="search"
      />

      <div className="nav-right">
        <Notification />
        <Avatar />
      </div>
    </header>
  );
}
