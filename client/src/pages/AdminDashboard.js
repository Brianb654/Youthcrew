import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api/api";
import "./AdminDashboard.css";
import "./AdminMembers.css";

const AdminDashboard = ({ isAdminLoggedIn, onLogout }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // ---------- Tabs ----------
  const [activeTab, setActiveTab] = useState("members");

  // ---------- Announcements ----------
  const [announcementText, setAnnouncementText] = useState("");
  const [announcements, setAnnouncements] = useState([]);

  // ---------- Members ----------
  const [members, setMembers] = useState([]);
  const [newMember, setNewMember] = useState({
    name: "",
    email: "",
    phone: "",
    picture: "",
    canUpload: false,
    role: "member",
  });
  const [editingId, setEditingId] = useState(null);
  const [editMember, setEditMember] = useState({ ...newMember });

  // ---------- Load Data ----------
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/login");
    } else {
      setLoading(false);
      const savedAnnouncements = JSON.parse(localStorage.getItem("announcements") || "[]");
      setAnnouncements(savedAnnouncements);
      fetchMembers();
    }
  }, [navigate]);

  const fetchMembers = async () => {
    try {
      const res = await API.get("/members");
      setMembers(res.data);
    } catch (err) {
      console.error("Failed to fetch members:", err);
    }
  };

  // ---------- Announcements Handlers ----------
  const handleAddAnnouncement = (e) => {
    e.preventDefault();
    if (!announcementText.trim()) return;

    const newItem = { id: Date.now(), title: announcementText.trim() };
    const updated = [newItem, ...announcements];
    setAnnouncements(updated);
    localStorage.setItem("announcements", JSON.stringify(updated));
    setAnnouncementText("");
  };

  const handleDeleteAnnouncement = (id) => {
    const updated = announcements.filter((item) => item.id !== id);
    setAnnouncements(updated);
    localStorage.setItem("announcements", JSON.stringify(updated));
  };

  // ---------- Members Handlers ----------
  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!newMember.name.trim()) return;

    try {
      const token = localStorage.getItem("adminToken");
      const res = await API.post("/members", newMember, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMembers([res.data, ...members]);
      setNewMember({
        name: "",
        email: "",
        phone: "",
        picture: "",
        canUpload: false,
        role: "member",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to add member");
    }
  };

  const handleDeleteMember = async (id) => {
    try {
      const token = localStorage.getItem("adminToken");
      await API.delete(`/members/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMembers(members.filter((m) => m._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete member");
    }
  };

  const startEdit = (member) => {
    setEditingId(member._id);
    setEditMember({ ...member });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditMember({ ...newMember });
  };

  const handleUpdateMember = async (id) => {
    try {
      const token = localStorage.getItem("adminToken");
      const res = await API.put(`/members/${id}`, editMember, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMembers(members.map((m) => (m._id === id ? res.data : m)));
      cancelEdit();
    } catch (err) {
      console.error(err);
      alert("Failed to update member");
    }
  };

  if (loading) return <p>Checking login...</p>;

  return (
    <div>
      {/* Pass admin props to Navbar */}
      <Navbar isAdminLoggedIn={isAdminLoggedIn} onLogout={onLogout} />

      <div className="admin-dashboard-container">
        <h1>Admin Dashboard</h1>

        {/* ---------- Tabs ---------- */}
        <div className="admin-tabs">
          <button
            className={activeTab === "members" ? "active-tab" : ""}
            onClick={() => setActiveTab("members")}
          >
            Members
          </button>
          <button
            className={activeTab === "announcements" ? "active-tab" : ""}
            onClick={() => setActiveTab("announcements")}
          >
            Announcements
          </button>
        </div>

        {/* ---------- Members ---------- */}
        {activeTab === "members" && (
          <div className="admin-section">
            <h2>Manage Members</h2>
            <form className="member-form" onSubmit={handleAddMember}>
              <input
                type="text"
                placeholder="Full Name"
                value={newMember.name}
                onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={newMember.email}
                onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
              />
              <input
                type="text"
                placeholder="Phone"
                value={newMember.phone}
                onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
              />
              <input
                type="text"
                placeholder="Picture URL"
                value={newMember.picture}
                onChange={(e) => setNewMember({ ...newMember, picture: e.target.value })}
              />
              <select
                value={newMember.role}
                onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
              >
                <option value="member">Member</option>
                <option value="moderator">Moderator</option>
                <option value="chairperson">Chairperson</option>
                <option value="treasurer">Treasurer</option>
              </select>
              <label>
                <input
                  type="checkbox"
                  checked={newMember.canUpload}
                  onChange={(e) => setNewMember({ ...newMember, canUpload: e.target.checked })}
                />
                Can Upload
              </label>
              <button type="submit">Add Member</button>
            </form>

            <ul className="members-list">
              {members.map((m) => (
                <li key={m._id} className="member-card">
                  {editingId === m._id ? (
                    <div className="edit-member-card">
                      <input
                        type="text"
                        value={editMember.name}
                        onChange={(e) => setEditMember({ ...editMember, name: e.target.value })}
                      />
                      <input
                        type="email"
                        value={editMember.email}
                        onChange={(e) => setEditMember({ ...editMember, email: e.target.value })}
                      />
                      <input
                        type="text"
                        value={editMember.phone}
                        onChange={(e) => setEditMember({ ...editMember, phone: e.target.value })}
                      />
                      <input
                        type="text"
                        value={editMember.picture}
                        onChange={(e) => setEditMember({ ...editMember, picture: e.target.value })}
                      />
                      <select
                        value={editMember.role}
                        onChange={(e) => setEditMember({ ...editMember, role: e.target.value })}
                      >
                        <option value="member">Member</option>
                        <option value="moderator">Moderator</option>
                        <option value="chairperson">Chairperson</option>
                        <option value="treasurer">Treasurer</option>
                      </select>
                      <label>
                        <input
                          type="checkbox"
                          checked={editMember.canUpload}
                          onChange={(e) => setEditMember({ ...editMember, canUpload: e.target.checked })}
                        />
                        Can Upload
                      </label>
                      <div className="edit-buttons">
                        <button onClick={() => handleUpdateMember(m._id)}>Save</button>
                        <button onClick={cancelEdit}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="view-member-card">
                      {m.picture && <img src={m.picture} alt={m.name} />}
                      <div className="member-info">
                        <p>{m.name}</p>
                        <p className="role">{m.role}</p>
                      </div>
                      <div className="member-actions">
                        <button onClick={() => startEdit(m)}>Edit</button>
                        <button onClick={() => handleDeleteMember(m._id)}>Delete</button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ---------- Announcements ---------- */}
        {activeTab === "announcements" && (
          <div className="admin-section">
            <h2>Manage Announcements</h2>
            <form className="member-form" onSubmit={handleAddAnnouncement}>
              <input
                type="text"
                placeholder="Write a new announcement"
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
              />
              <button type="submit">Post</button>
            </form>

            <ul className="members-list">
              {announcements.map((item) => (
                <li key={item.id} className="member-card">
                  <div className="view-member-card">
                    <span>{item.title}</span>
                    <div className="member-actions">
                      <button onClick={() => handleDeleteAnnouncement(item.id)}>Delete</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;