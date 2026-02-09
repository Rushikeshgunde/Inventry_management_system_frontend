import { useState } from "react";
import "../../style/ProfileSettings.css";

export default function ProfileSettings() {
  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Profile Updated");
  };

  return (
    <div className="profilesettings">
      <h3 className="profilesettings-title">Profile Settings</h3>

      <form className="profilesettings-form" onSubmit={handleSubmit}>
        <input
          className="profilesettings-input"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          className="profilesettings-input"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <button className="profilesettings-btn" type="submit">
          Save
        </button>
      </form>
    </div>
  );
}
