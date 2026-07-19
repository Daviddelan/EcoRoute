import React, { useState } from "react";
import Calculator from "./Calculator";
import Summary from "./Summary";
import Sidebar from "./Sidebar";
import Header from "./Header";

const Dashboard = () => {
  const [emissionsData, setEmissionsData] = useState({
    car: 0,
    bus: 0,
    bike: 0,
    plane: 0,
  });

  const updateEmissionsData = (mode, emissions) => {
    setEmissionsData((prevData) => ({
      ...prevData,
      [mode]: parseFloat(emissions),
    }));
  };

  return (
    <div style={styles.dashboard}>
      <Sidebar />
      <div style={styles.mainContent}>
        <Header />
        <div style={styles.content}>
         
          <div style={styles.summaryContainer}>
            <Summary
              title="Total Emissions"
              value={`${Object.values(emissionsData).reduce((a, b) => a + b, 0).toFixed(2)} kg CO₂`}
              subtitle="All Modes"
            />
          
          
          </div>
          <Calculator updateEmissionsData={updateEmissionsData} />
          
        </div>
      </div>
    </div>
  );
};
const styles = {
    dashboard: {
      display: "flex",
      backgroundColor: "#F5F5F5",
      minHeight: "100vh",
    },
    mainContent: {
      flex: 1,
      marginLeft: "250px",
      padding: "40px",
    },
    content: {
      maxWidth: "1200px",
      margin: "0 auto",
      backgroundColor: "#FFFFFF",
      padding: "30px",
      borderRadius: "16px",
      boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
    },
    title: {
      textAlign: "center",
      fontSize: "2rem",
      fontWeight: "700",
      color: "#388E3C",
      marginBottom: "30px",
    },
    summaryContainer: {
      display: "flex",
      justifyContent: "space-between",
      gap: "20px",
      flexWrap: "wrap",
      marginBottom: "40px",
    },
  };
  

export default Dashboard;
