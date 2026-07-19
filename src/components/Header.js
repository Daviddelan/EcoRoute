import React from "react";

const Header = () => {
  return (
    <div style={styles.header}>
      <div style={styles.logo}>Dashboard</div>
      <div style={styles.profile}>👤 Profile</div>
    </div>
  );
};

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#4CAF50",
    padding: "10px 20px",
    color: "#fff",
    borderRadius: "8px",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  profile: {
    cursor: "pointer",
    padding: "10px",
    backgroundColor: "#fff",
    color: "#4CAF50",
    borderRadius: "8px",
  },
};

export default Header;
