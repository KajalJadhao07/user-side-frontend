import React, { useState, useEffect } from "react";
import TopBar from "../components/Topbar";
import { user as mockUser } from "../data/user";

function Profile() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    occupation: "",
    employer: "",
    income: ""
  });
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setUser({
        name: "John Customer",
        email: "customer@demo.com",
        phone: "+1 (555) 123-4567",
        address: "123 Main St, Anytown, ST 12345",
        occupation: "Software Engineer",
        employer: "Tech Corp Inc.",
        income: "$85,000"
      });
      setLoading(false);
    }, 800);
  }, []);

  useEffect(() => {
    if (user) setForm(user);
  }, [user]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleEdit() {
    setEditing(true);
  }

  function handleSave() {
    setSaving(true);
    setTimeout(() => {
      setUser(form);
      setSaving(false);
      setEditing(false);
      alert("Profile updated successfully!");
    }, 1000);
  }

  if (loading) return <div className="profile-loading">Loading profile...</div>;

  return (
    <>
      <TopBar />
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-header-left">
            <h1>Profile</h1>
            <p>Manage your personal information and preferences</p>
          </div>
          <div className="profile-header-right">
            {!editing ? (
              <button className="profile-edit-btn" onClick={handleEdit}>
                Edit Profile
              </button>
            ) : (
              <button
                className="profile-save-btn"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            )}
          </div>
        </div>
        <div className="profile-grid">
          <div className="profile-card">
            <h2 className="profile-card-title">Personal Information</h2>
            <p className="profile-sub">Your basic personal details</p>
            <div className="profile-fields">
              <div className="profile-row">
                <div className="profile-field">
                  <label className="profile-label">Full Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className={`profile-input${editing ? ' editable' : ''}`}
                    readOnly={!editing}
                  />
                </div>
                <div className="profile-field">
                  <label className="profile-label">Email</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className={`profile-input${editing ? ' editable' : ''}`}
                    readOnly={!editing}
                  />
                </div>
              </div>
              <div className="profile-row">
                <div className="profile-field">
                  <label className="profile-label">Phone Number</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className={`profile-input${editing ? ' editable' : ''}`}
                    readOnly={!editing}
                  />
                </div>
              </div>
              <div className="profile-row">
                <div className="profile-field" style={{ width: "100%" }}>
                  <label className="profile-label">Address</label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    className={`profile-input${editing ? ' editable' : ''}`}
                    rows={2}
                    readOnly={!editing}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="profile-card">
            <h2 className="profile-card-title">Employment Information</h2>
            <p className="profile-sub">Your current employment details</p>
            <div className="profile-fields">
              <div className="profile-row">
                <div className="profile-field">
                  <label className="profile-label">Occupation</label>
                  <input
                    name="occupation"
                    value={form.occupation}
                    onChange={handleChange}
                    className={`profile-input${editing ? ' editable' : ''}`}
                    readOnly={!editing}
                  />
                </div>
              </div>
              <div className="profile-row">
                <div className="profile-field">
                  <label className="profile-label">Employer</label>
                  <input
                    name="employer"
                    value={form.employer}
                    onChange={handleChange}
                    className={`profile-input${editing ? ' editable' : ''}`}
                    readOnly={!editing}
                  />
                </div>
              </div>
              <div className="profile-row">
                <div className="profile-field">
                  <label className="profile-label">Annual Income</label>
                  <input
                    name="income"
                    value={form.income}
                    onChange={handleChange}
                    className={`profile-input${editing ? ' editable' : ''}`}
                    readOnly={!editing}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Account Settings Card */}
        <div className="account-card">
          <h2 className="account-title">Account Settings</h2>
          <p className="account-sub">Manage your account preferences and security</p>
          <div className="account-options">
            <button className="account-btn">Change Password</button>
            <button className="account-btn">Two-Factor Auth</button>
            <button className="account-btn">Notification Settings</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;