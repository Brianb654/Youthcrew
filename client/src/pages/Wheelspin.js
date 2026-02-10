import React, { useEffect, useState } from "react";
import API from "../api/api";

const Wheelspin = () => {
  const [spins, setSpins] = useState([]);

  useEffect(() => {
    API.get("/wheelspins")
      .then(res => setSpins(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Wheel Spins</h1>
      <ul>
        {spins.map(s => (
          <li key={s._id}>{s.result}</li>
        ))}
      </ul>
    </div>
  );
};

export default Wheelspin;
