import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { datadogRum } from '@datadog/browser-rum';

import Homepage from './components/Homepage';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import Calculator from './components/Calculator';
import Dashboard from './components/Dashboard';
import CarbonEmissionsMap from './components/CarbonEmissionsMap';
import CarpoolSuggestions from './components/CarpoolSuggestions';


datadogRum.init({
  applicationId: '3733da2a-b4d3-4a95-b040-925f0b4b9d38', // Your Application ID
  clientToken: 'pubcf62189f49c925d7c15c945fd57cb605',    // Your Client Token
  site: 'datadoghq.com',                                 // Datadog site
  service: 'nextjs-app',                                 // Your app/service name
  env: 'production',                                     // Environment (e.g., production, staging)
  trackInteractions: true,                               // Track user interactions
  trackResources: true,                                  // Track network requests
  trackLongTasks: true,                                  // Track long-running JavaScript tasks
});


datadogRum.startSessionReplayRecording();

function App() {
  // Your app's routing and content
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/carbon-emissions-map" element={<CarbonEmissionsMap />} />
        <Route path="/carpool-suggestions" element={<CarpoolSuggestions />} />
      </Routes>
    </Router>
  );
}

export default App;