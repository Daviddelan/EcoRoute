import React, { useEffect, useState } from "react";
import  db  from "../firebase";
import { collection, getDocs } from "firebase/firestore";

const Summary = () => {
  const [totalEmissions, setTotalEmissions] = useState(0);

  useEffect(() => {
    const fetchEmissions = async () => {
      const emissionsCollection = collection(db, "emissions");
      const snapshot = await getDocs(emissionsCollection);

      let total = 0;

      snapshot.forEach((doc) => {
        const data = doc.data();
        total += data.emissions;
      });

      setTotalEmissions(total.toFixed(2));
    };

    fetchEmissions();
  }, []);

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Total Emissions</h3>
      <p style={styles.value}>{totalEmissions} kg CO₂</p>
      <p style={styles.subtitle}>Accumulated Emissions</p>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    flex: "1",
    margin: "10px",
    cursor: "pointer",
  },
  title: {
    fontSize: "1.1rem",
    color: "#388E3C",
    fontWeight: "600",
    marginBottom: "10px",
  },
  value: {
    fontSize: "1.6rem",
    fontWeight: "bold",
    color: "#333333",
    marginBottom: "5px",
  },
  subtitle: {
    fontSize: "0.9rem",
    color: "#757575",
  },
};

export default Summary;
