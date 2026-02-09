import { useState } from "react";
import "../../style/PasswordSettings.css";

export default function PasswordSettings() {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Password Changed");
  };

  return (
    <div className="passwordsettings">
      <h3 className="passwordsettings-title">Change Password</h3>

      <form
        className="passwordsettings-form"
        onSubmit={handleSubmit}
      >
        <input
          className="passwordsettings-input"
          type="password"
          name="oldPassword"
          placeholder="Old Password"
          value={form.oldPassword}
          onChange={handleChange}
        />

        <input
          className="passwordsettings-input"
          type="password"
          name="newPassword"
          placeholder="New Password"
          value={form.newPassword}
          onChange={handleChange}
        />

        <button
          className="passwordsettings-btn"
          type="submit"
        >
          Update Password
        </button>
      </form>
    </div>
  );
}
