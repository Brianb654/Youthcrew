import React, { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "./AdminMembers.css"; // make sure your CSS file is used

const AdminMembers = () => {
  const navigate = useNavigate();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states for adding new member
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [picture, setPicture] = useState("");
  const [canUpload, setCanUpload] = useState(false);
  const [role, setRole] = useState("Member"); // new role field

  // State for editing
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editPicture, setEditPicture] = useState("");
  const [editCanUpload, setEditCanUpload] = useState(false);
  const [editRole, setEditRole] = useState("Member"); // new edit role field

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/login");
    } else {
      fetchMembers();
      setLoading(false);
    }
  }, [navigate]);

  const fetchMembers = async () => {
    try {
      const res = await API.get("/members");
      setMembers(res.data);
    } catch (err) {
      console.error("Failed to fetch members", err);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      const token = localStorage.getItem("adminToken");
      const res = await API.post(
        "/members",
        { name, email, phone, picture, canUpload, role },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMembers([res.data, ...members]);
      // Reset form
      setName(""); setEmail(""); setPhone(""); setPicture(""); setCanUpload(false); setRole("Member");
    } catch (err) {
      console.error(err);
      alert("Failed to add member");
    }
  };

  const handleDelete = async (id) => {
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
    setEditName(member.name);
    setEditEmail(member.email || "");
    setEditPhone(member.phone || "");
    setEditPicture(member.picture || "");
    setEditCanUpload(member.canUpload || false);
    setEditRole(member.role || "Member");
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleUpdate = async (id) => {
    try {
      const token = localStorage.getItem("adminToken");
      const res = await API.put(
        `/members/${id}`,
        { 
          name: editName, 
          email: editEmail, 
          phone: editPhone, 
          picture: editPicture, 
          canUpload: editCanUpload,
          role: editRole 
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMembers(members.map((m) => (m._id === id ? res.data : m)));
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update member");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <Navbar />
      <div className="admin-members-container">
        <h1>Admin Members</h1>

        {/* Add Member Form */}
        <form className="member-form" onSubmit={handleAddMember}>
          <input
            type="text"
            value={name}
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            value={email}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="text"
            value={phone}
            placeholder="Phone"
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="text"
            value={picture}
            placeholder="Picture URL"
            onChange={(e) => setPicture(e.target.value)}
          />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="Member">Member</option>
            <option value="Secretary">Secretary</option>
            <option value="Treasurer">Treasurer</option>
            <option value="Chairperson">Chairperson</option>
            <option value="Vice-Chairperson">Vice-Chairperson</option>
            <option value="Public Relations Officer">Public Relations Officer</option>
            <option value="Events Coordinator">Events Coordinator</option>
            <option value="Committee Member">Committee Member</option>
            <option value="Moderator">Moderator</option>
          </select>
          <label>
            <input
              type="checkbox"
              checked={canUpload}
              onChange={(e) => setCanUpload(e.target.checked)}
            /> Can Upload
          </label>
          <button type="submit">Add Member</button>
        </form>

        {/* Members List */}
        {members.length === 0 ? (
          <p>No members yet</p>
        ) : (
          <ul className="members-list">
            {members.map((m) => (
              <li key={m._id} className="member-card">
                {editingId === m._id ? (
                  <div className="edit-member-card">
                    <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} />
                    <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} />
                    <input type="text" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} />
                    <input type="text" value={editPicture} onChange={(e) => setEditPicture(e.target.value)} />
                    <select value={editRole} onChange={(e) => setEditRole(e.target.value)}>
                      <option value="Member">Member</option>
                      <option value="Secretary">Secretary</option>
                      <option value="Treasurer">Treasurer</option>
                      <option value="Chairperson">Chairperson</option>
                      <option value="Vice-Chairperson">Vice-Chairperson</option>
                      <option value="Public Relations Officer">Public Relations Officer</option>
                      <option value="Events Coordinator">Events Coordinator</option>
                      <option value="Committee Member">Committee Member</option>
                      <option value="Moderator">Moderator</option>
                    </select>
                    <label>
                      <input type="checkbox" checked={editCanUpload} onChange={(e) => setEditCanUpload(e.target.checked)} /> Can Upload
                    </label>
                    <div className="edit-buttons">
                      <button onClick={() => handleUpdate(m._id)}>Save</button>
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
                      <button onClick={() => handleDelete(m._id)}>Delete</button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default AdminMembers;
