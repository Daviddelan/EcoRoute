import React, { useState } from "react";
import LogRocket from "logrocket";
import db from "../firebase";
import { collection, addDoc } from "firebase/firestore";

const emissionFactors = {
    car: 0.1694,
    bus: 0.0822,
    bike: 0,
    plane: 3.16,
};

const Calculator = () => {
    const [distance, setDistance] = useState("");
    const [transportMode, setTransportMode] = useState("car");
    const [fuelEfficiency, setFuelEfficiency] = useState("");
    const [error, setError] = useState("");

    const handleCalculate = async () => {
        setError("");
        try {
            const distanceNum = parseFloat(distance);
            const fuelEfficiencyNum = parseFloat(fuelEfficiency);

            if (isNaN(distanceNum) || distanceNum <= 0) {
                throw new Error("Invalid distance value entered.");
            }

            if (transportMode === "car" && (isNaN(fuelEfficiencyNum) || fuelEfficiencyNum <= 0)) {
                throw new Error("Invalid fuel efficiency value entered for cars.");
            }

            let emissions = 0;
            if (transportMode === "car") {
                emissions = (distanceNum / fuelEfficiencyNum) * emissionFactors[transportMode];
            } else {
                emissions = distanceNum * emissionFactors[transportMode];
            }

            emissions = emissions.toFixed(2);

            await addDoc(collection(db, "emissions"), {
                mode: transportMode,
                emissions: parseFloat(emissions),
                distance: distanceNum,
                timestamp: new Date(),
            });

            alert(`Your calculated emissions are: ${emissions} kg CO₂`);
        } catch (err) {
            setError(err.message);
            LogRocket.captureException(err); // Log the error to LogRocket
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Carbon Emission Calculator</h1>
            <p style={styles.description}>
                Calculate the environmental impact of your journey.
            </p>
            <div style={styles.inputGroup}>
                <label style={styles.label}>Distance Traveled (km):</label>
                <input
                    type="number"
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    style={styles.input}
                    placeholder="Enter distance"
                />
            </div>
            <div style={styles.inputGroup}>
                <label style={styles.label}>Transportation Mode:</label>
                <select
                    value={transportMode}
                    onChange={(e) => {
                        setTransportMode(e.target.value);
                        LogRocket.log(`User selected transportation mode: ${e.target.value}`);
                    }}
                    style={styles.input}
                >
                    <option value="car">Car</option>
                    <option value="bus">Bus</option>
                    <option value="bike">Bike</option>
                    <option value="plane">Airplane</option>
                </select>
            </div>
            {transportMode === "car" && (
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Fuel Efficiency (km/l):</label>
                    <input
                        type="number"
                        value={fuelEfficiency}
                        onChange={(e) => setFuelEfficiency(e.target.value)}
                        style={styles.input}
                        placeholder="Enter fuel efficiency"
                    />
                </div>
            )}
            <button
                onClick={() => {
                    LogRocket.log("User clicked Calculate button");
                    handleCalculate();
                }}
                style={styles.button}
            >
                Calculate
            </button>
            {error && <p style={styles.error}>{error}</p>}
        </div>
    );
};

const styles = {
    container: {
        backgroundColor: "#fff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        margin: "20px auto",
        maxWidth: "600px",
        textAlign: "center",
    },
    title: {
        fontSize: "1.8rem",
        fontWeight: "bold",
        color: "#4CAF50",
        marginBottom: "10px",
    },
    description: {
        fontSize: "1rem",
        color: "#666",
        marginBottom: "20px",
    },
    inputGroup: {
        marginBottom: "15px",
        textAlign: "left",
    },
    label: {
        fontSize: "1rem",
        color: "#444",
        display: "block",
        marginBottom: "5px",
    },
    input: {
        width: "100%",
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #ddd",
        backgroundColor: "#f9f9f9",
        fontSize: "1rem",
    },
    button: {
        width: "100%",
        padding: "12px",
        backgroundColor: "#4CAF50",
        border: "none",
        borderRadius: "8px",
        color: "#FFF",
        fontWeight: "bold",
        fontSize: "1rem",
        cursor: "pointer",
        marginTop: "10px",
    },
    error: {
        color: "red",
        fontSize: "0.9rem",
        marginTop: "10px",
    },
};

export default Calculator;
