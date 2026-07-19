import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>EcoRoute</h2>
      <ul style={styles.nav}>
        <li style={styles.navItem}>
          <NavLink
            to="/"
            style={({ isActive }) =>
              isActive ? { ...styles.link, ...styles.activeLink } : styles.link
            }
          >
            Dashboard
          </NavLink>
        </li>
        <li style={styles.navItem}>
          <NavLink
            to="/carpool-suggestions"
            style={({ isActive }) =>
              isActive ? { ...styles.link, ...styles.activeLink } : styles.link
            }
          >
            Carpool Suggestions
          </NavLink>
        </li>
        <li style={styles.navItem}>
        <NavLink
  to="/carbon-emissions-map" // Update the path to match the route
  style={({ isActive }) =>
    isActive ? { ...styles.link, ...styles.activeLink } : styles.link
  }
>
  Carbon Emissions Map
</NavLink>

        </li>
      </ul>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "250px",
    backgroundColor: "#388E3C",
    color: "#FFFFFF",
    height: "100vh",
    padding: "20px",
    position: "fixed",
    top: 0,
    left: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "2px 0 8px rgba(0, 0, 0, 0.1)",
  },
  logo: {
    fontSize: "2rem",
    fontWeight: "700",
    marginBottom: "30px",
    color: "#FFFFFF",
  },
  nav: {
    listStyleType: "none",
    padding: 0,
    width: "100%",
  },
  navItem: {
    marginBottom: "20px",
  },
  link: {
    color: "#FFFFFF",
    textDecoration: "none",
    display: "block",
    padding: "12px 20px",
    borderRadius: "8px",
    fontWeight: "500",
    transition: "background-color 0.3s ease, transform 0.2s ease",
  },
  activeLink: {
    backgroundColor: "#2E7D32",
    transform: "scale(1.05)",
  },
};

export default Sidebar;
