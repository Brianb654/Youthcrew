import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "./Announcements.css"; // CSS file for scrolling effect

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("announcements") || "[]");
    setAnnouncements(saved);
  }, []);

  if (announcements.length === 0) return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <Navbar />
      <h1>Announcements</h1>
      <p>No announcements yet.</p>
    </div>
  );

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <Navbar />
      <h1>Announcements</h1>

      {/* Scrolling container */}
      <div className="scrolling-container">
        <div className="scrolling-text">
          {announcements.map((item) => (
            <span key={item.id} className="scroll-item">
              {item.title}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Announcements;
