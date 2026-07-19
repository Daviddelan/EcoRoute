import React from "react";

const TravelLogPage = () => {
  const rows = [
    { date: "2024-11-25", distance: "50 km", mode: "Car", emissions: "10 kg CO₂" },
    { date: "2024-11-24", distance: "30 km", mode: "Bus", emissions: "2.4 kg CO₂" },
  ];

  return (
    <div style={styles.container}>
      <h1>Travel Logs</h1>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Distance</th>
            <th>Mode</th>
            <th>Emissions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>{row.date}</td>
              <td>{row.distance}</td>
              <td>{row.mode}</td>
              <td>{row.emissions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    marginTop: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "10px",
    borderBottom: "1px solid #ddd",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #ddd",
  },
};

export default TravelLogPage;
