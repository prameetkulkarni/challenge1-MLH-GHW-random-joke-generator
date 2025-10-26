import React from "react";
import JokeGenerator from "./JokeGenerator";

// Main App component
function App() {
  return (
    <div style={{ padding: 32, fontFamily: "Arial, sans-serif", textAlign: "center" }}>
      <h1>Random Joke Generator</h1>
      <JokeGenerator />
    </div>
  );
}

export default App;