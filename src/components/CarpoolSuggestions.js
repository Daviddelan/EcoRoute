import React, { useState, useEffect } from "react";
import { collection, query, where, getDocs, Timestamp } from "firebase/firestore";
import db from "../firebase"; // Firebase configuration

const styles = {
  suggestionsContainer: {
    padding: "20px",
    backgroundColor: "#f8fdf7",
    fontFamily: "Arial, sans-serif",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
    maxWidth: "500px",
    margin: "20px auto",
  },
  suggestionHeader: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  suggestionItem: {
    padding: "10px",
    backgroundColor: "#fff",
    borderRadius: "5px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  noSuggestions: {
    fontSize: "16px",
    color: "#888",
  },
};

const CarpoolSuggestions = ({ userOrigin, userDestination }) => {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const now = Date.now();
        const minTimestamp = Timestamp.fromMillis(now - 2 * 60 * 1000); // 2 minutes before
        const maxTimestamp = Timestamp.fromMillis(now + 2 * 60 * 1000); // 2 minutes after

        // Query Firestore for matching routes within the timestamp range
        const q = query(
          collection(db, "user_routes"),
          where("origin", "==", userOrigin),
          where("destination", "==", userDestination),
          where("timestamp", ">=", minTimestamp),
          where("timestamp", "<=", maxTimestamp)
        );

        const querySnapshot = await getDocs(q);

        // Map and store matching results
        const matches = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setSuggestions(matches);
      } catch (error) {
        console.error("Error fetching carpool suggestions:", error);
      }
    };

    if (userOrigin && userDestination) {
      fetchSuggestions();
    }
  }, [userOrigin, userDestination]);

  return (
    <div style={styles.suggestionsContainer}>
      <h2 style={styles.suggestionHeader}>Carpool Suggestions</h2>
      {suggestions.length > 0 ? (
        suggestions.map((suggestion) => (
          <div key={suggestion.id} style={styles.suggestionItem}>
            <span>
              From: {suggestion.origin} <br />
              To: {suggestion.destination} <br />
              Time:{" "}
              {new Date(suggestion.timestamp.seconds * 1000).toLocaleTimeString()}
            </span>
            <span>
              <strong>User:</strong> {suggestion.user || "Anonymous"}
            </span>
          </div>
        ))
      ) : (
        <p style={styles.noSuggestions}>No carpool suggestions found within the time range.</p>
      )}
    </div>
  );
};

export default CarpoolSuggestions;