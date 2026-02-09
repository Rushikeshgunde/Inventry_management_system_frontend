import { useState } from "react";
import "../../style/SystemSettings.css";

export default function SystemSettings() {
  const [settings, setSettings] = useState({
    companyName: "",
    currency: "INR",
    lowStockLimit: 5,
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("System Settings Saved");
  };

  return (
    <div className="systemsettings">
      <h3 className="systemsettings-title">System Settings</h3>

      <form
        className="systemsettings-form"
        onSubmit={handleSubmit}
      >
        <input
          className="systemsettings-input"
          name="companyName"
          placeholder="Company Name"
          value={settings.companyName}
          onChange={handleChange}
        />

        <input
          className="systemsettings-input"
          name="currency"
          placeholder="Currency"
          value={settings.currency}
          onChange={handleChange}
        />

        <input
          className="systemsettings-input"
          type="number"
          name="lowStockLimit"
          placeholder="Low Stock Threshold"
          value={settings.lowStockLimit}
          onChange={handleChange}
        />

        <button
          className="systemsettings-btn"
          type="submit"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}
