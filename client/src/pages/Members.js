import React, { useEffect, useState } from "react";
import API from "../api/api";
import "./Members.css";

const Members = ({ isAdminLoggedIn }) => {
  const [members, setMembers] = useState([]);

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [picture, setPicture] = useState("");
  const [role, setRole] = useState("member");

  // Fetch members
  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await API.get("/members");
      setMembers(res.data);
    } catch (err) {
      console.error("Failed to fetch members:", err);
    }
  };

  // Add member (Admin only)
  const handleAddMember = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      const res = await API.post("/members", {
        name,
        email,
        picture,
        role,
      });

      setMembers([res.data, ...members]);

      // Clear form
      setName("");
      setEmail("");
      setPicture("");
      setRole("member");

    } catch (err) {
      console.error("Failed to add member:", err);
      alert("Failed to add member");
    }
  };

  return (
    <div className="page-glass members-page">

      <h2>Our Members</h2>

      {/* ================= ADMIN FORM ================= */}
      {isAdminLoggedIn && (
        <form className="member-form" onSubmit={handleAddMember}>

          <h3>Add New Member</h3>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Profile Picture URL"
            value={picture}
            onChange={(e) => setPicture(e.target.value)}
          />

          {/* ROLE SELECT */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="member">Member</option>
            <option value="moderator">Moderator</option>
            <option value="chairperson">Chairperson</option>
            <option value="treasurer">Treasurer</option>
          </select>

          <button type="submit">Add Member</button>

        </form>
      )}

      {/* ================= MEMBERS CARDS ================= */}
      <div className="members-grid">

        {members.length === 0 ? (
          <p>No members yet.</p>
        ) : (
          members.map((m) => (
            <div key={m._id} className="member-card">

              {/* Image */}
              <div className="member-image">
                <img
                  src={
                    m.picture ||
                    "https://via.placeholder.com/150?text=No+Image"
                  }
                  alt={m.name}
                />
              </div>

              {/* Info */}
              <div className="member-info">

                <h3>{m.name}</h3>

                {/* ROLE */}
                <span className="member-role">
                  {m.role?.toUpperCase()}
                </span>

                {/* ADMIN ONLY INFO */}
                {isAdminLoggedIn && (
                  <div className="admin-info">
                    <p><strong>Email:</strong> {m.email || "-"}</p>
                  </div>
                )}

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default Members;
