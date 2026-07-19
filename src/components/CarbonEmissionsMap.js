// Install dependencies: npm install @react-google-maps/api

import React, { useState } from "react";
import {
  GoogleMap,
  useLoadScript,
  Autocomplete,
  DirectionsRenderer,
} from "@react-google-maps/api";
import { collection, addDoc } from "firebase/firestore";
import db from "../firebase"; // Firebase Firestore instance

const libraries = ["places"];

const center = {
  lat: 5.5593, // Default center
  lng: 0.1974,
};

const styles = {
  carbonEmissionsContainer: {
    fontFamily: "Arial, sans-serif",
    margin: 0,
    padding: 0,
    height: "100vh",
    display: "flex",
    position: "relative",
    backgroundColor: "#f8fdf7",
  },
  inputContainer: {
    position: "absolute",
    top: "20px",
    left: "20px",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
    zIndex: 10,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  inputGroup: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  inputBox: {
    padding: "10px",
    fontSize: "16px",
    width: "250px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    boxShadow: "inset 0 2px 5px rgba(0, 0, 0, 0.1)",
  },
  inputBoxFocus: {
    borderColor: "#52b788",
    boxShadow: "0 0 5px rgba(82, 183, 136, 0.5)",
  },
  locationButton: {
    backgroundColor: "#52b788",
    border: "none",
    padding: "10px",
    color: "white",
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background-color 0.3s ease",
  },
  locationButtonHover: {
    backgroundColor: "#40916c",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    color: "white",
    backgroundColor: "#52b788",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  buttonHover: {
    backgroundColor: "#40916c",
  },
  mapsContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 1,
  },
  routesInfo: {
    position: "absolute",
    bottom: "20px",
    left: "20px",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
    zIndex: 10,
    width: "300px",
  },
  routesInfoHeader: {
    margin: "0 0 10px",
    fontSize: "18px",
    color: "#2d6a4f",
  },
  routeInfo: {
    padding: "10px 0",
    borderBottom: "1px solid #ccc",
  },
  routeInfoLastChild: {
    borderBottom: "none",
  },
  routeInfoText: {
    margin: "5px 0",
    fontSize: "14px",
    lineHeight: 1.4,
  },
  routeColor: {
    fontWeight: "bold",
    padding: "2px 5px",
    borderRadius: "5px",
    fontSize: "14px",
    marginLeft: "5px",
    display: "inline-block",
  },
  resetButton: {
    backgroundColor: "#52b788",
    border: "none",
    padding: "10px",
    color: "white",
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background-color 0.3s ease",
    fontSize: "16px",
  },
  resetButtonHover: {
    backgroundColor: "#40916c",
  },
  buttonGroup: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  superscript: {
    verticalAlign: "super",
    fontSize: "smaller",
  },
};

const CarbonEmissionsMap = () => {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_API_KEY, // Access API Key from environment variables
    libraries,
  });

  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [directions, setDirections] = useState(null);
  const [autocompleteStart, setAutocompleteStart] = useState(null);
  const [autocompleteEnd, setAutocompleteEnd] = useState(null);

  const handlePlaceSelect = (type, autocomplete) => {
    const place = autocomplete.getPlace();
    if (type === "start") setOrigin(place.formatted_address);
    else setDestination(place.formatted_address);
  };

  const resetFields = () => {
    setOrigin("");
    setDestination("");
    setDirections(null); // Clear the routes
  };

  const calculateRoute = async () => {
    if (!origin || !destination) {
      alert("Please provide both origin and destination.");
      return;
    }
    try {
      const directionsService = new window.google.maps.DirectionsService();

      directionsService.route(
        {
          origin,
          destination,
          travelMode: window.google.maps.TravelMode.DRIVING,
          provideRouteAlternatives: true,
        },
        async (result, status) => {
            if (status === window.google.maps.DirectionsStatus.OK) {
              setDirections(result);
  
              // Save the route to Firestore
              await addDoc(collection(db, "user_routes"), {
                origin,
                destination,
                timestamp: new Date(),
              });
            } else {
              console.error(`Error fetching directions: ${status}`);
            }
          }
        );
      } catch (error) {
        console.error("Error calculating route:", error);
      }
    };
  

  const useCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setOrigin(`${latitude},${longitude}`);
      },
      (error) => console.error("Error fetching location", error)
    );
  };

  const calculateCO2 = (distance) => {
    const CO2_PER_KM = 120; // Example value (grams/km)
    return Math.round((distance / 1000) * CO2_PER_KM); // Convert meters to kilometers
  };

  const routeColors = ["red", "blue", "gray", "brown"];

  if (!isLoaded) return <div>Loading...</div>;

  return (
    <div style={styles.carbonEmissionsContainer}>
      <div style={styles.inputContainer}>
        <div style={styles.inputGroup}>
          <Autocomplete
            onLoad={(autocomplete) => setAutocompleteStart(autocomplete)}
            onPlaceChanged={() => handlePlaceSelect("start", autocompleteStart)}
          >
            <input
              type="text"
              style={styles.inputBox}
              placeholder="Enter starting point"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            />
          </Autocomplete>
          <button
            style={styles.locationButton}
            onClick={useCurrentLocation}
          >
            <i className="fas fa-map-marker-alt"></i>
          </button>
        </div>
        <Autocomplete
          onLoad={(autocomplete) => setAutocompleteEnd(autocomplete)}
          onPlaceChanged={() => handlePlaceSelect("end", autocompleteEnd)}
        >
          <input
            type="text"
            style={styles.inputBox}
            placeholder="Enter destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </Autocomplete>
        <div style={styles.buttonGroup}>
          <button style={styles.button} onClick={calculateRoute}>
            Calculate Route
          </button>
          <button style={styles.resetButton} onClick={resetFields}>
            <i className="fas fa-redo-alt"></i>
          </button>
        </div>
      </div>
      <div style={styles.mapsContainer}>
        <GoogleMap mapContainerStyle={{ height: "100%", width: "100%" }} center={center} zoom={8}>
          {directions &&
            directions.routes.map((route, index) => (
              <DirectionsRenderer
                key={index}
                directions={{
                  ...directions,
                  routes: [route],
                }}
                options={{
                  polylineOptions: {
                    strokeColor: routeColors[index % routeColors.length],
                    strokeWeight: 5,
                  },
                }}
              />
            ))}
        </GoogleMap>
      </div>
      {directions && (
        <div style={styles.routesInfo}>
          <h3 style={styles.routesInfoHeader}>Routes Information</h3>
          {directions.routes.map((route, index) => (
            <div
              style={{
                ...styles.routeInfo,
                ...(index === directions.routes.length - 1
                  ? styles.routeInfoLastChild
                  : {}),
              }}
              key={index}
            >
              <p style={styles.routeInfoText}>
                Route {index + 1} (<span style={{color: routeColors[index % routeColors.length]}}
>color</span>
                ): {route.legs[0].distance.text}, {route.legs[0].duration.text}
              </p>
              <p style={styles.routeInfoText}>
                CO<span style={styles.superscript}>2</span> Emissions:{" "}
                {calculateCO2(route.legs[0].distance.value)} grams
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CarbonEmissionsMap;

