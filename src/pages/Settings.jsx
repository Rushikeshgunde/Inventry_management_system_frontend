import { useState } from "react";
import ProfileSettings from "../components/settings/ProfileSettings";
import PasswordSettings from "../components/settings/PasswordSettings";
import SystemSettings from "../components/settings/SystemSettings";
import "../style/Settings.css";

export default function Settings() {
  const [tab, setTab] = useState("profile");

  return (
    <div className="settings">
      <h2 className="settings-title">Settings</h2>

      {/* Tabs */}
      <div className="settings-tabs">
        <button
          className={`settings-tab
             ${tab === "profile" ? "active" : ""}`}
          onClick={() => setTab("profile")}
        >
          Profile
        </button>

        <button
          className={`settings-tab
          ${tab === "password" ? "active" : ""}`}
          onClick={() => setTab("password")}
        >
          Password
        </button>

        <button
          className={`settings-tab
          ${tab === "system" ? "active" : ""}`}
          onClick={() => setTab("system")}
        >
          System
        </button>
      </div>

      {/* Content */}
      <div className="settings-content">
        {tab === "profile" && <ProfileSettings />}
        {tab === "password" && <PasswordSettings />}
        {tab === "system" && <SystemSettings />}
      </div>
    </div>
  );
}
