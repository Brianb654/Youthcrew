import React from "react";
import Announcements from "./Announcements"; // keep original component
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container page-glass">
      {/* ===== Announcements Only ===== */}
      <Announcements /> {/* shows exactly like the Announcements page */}

      {/* ===== Other Home Content can go below if needed ===== */}
    </div>
  );
};

export default Home;
