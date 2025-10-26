import React, { useState } from "react";

// A list of jokes to choose from
const JOKES = [
  "Why don't scientists trust atoms? Because they make up everything!",
  "Why did the computer show up at work late? It had a hard drive.",
  "Why did the scarecrow win an award? Because he was outstanding in his field!",
  "I'm reading a book about anti-gravity. It's impossible to put down!",
  "Parallel lines have so much in common. It’s a shame they’ll never meet."
];

// Returns a random joke from the list
function getRandomJoke() {
  const randomIndex = Math.floor(Math.random() * JOKES.length);
  return JOKES[randomIndex];
}

// JokeGenerator component
function JokeGenerator() {
  // State to store the current joke
  const [joke, setJoke] = useState(getRandomJoke());

  // Handler to generate a new random joke
  function handleNewJoke() {
    let newJoke;
    do {
      newJoke = getRandomJoke();
    } while (newJoke === joke && JOKES.length > 1); // Avoid immediate repeat
    setJoke(newJoke);
  }

  return (
    <div>
      <div style={{
        margin: "24px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        maxWidth: "400px",
        background: "#fafafa",
        fontSize: "1.2em",
      }}>
        {joke}
      </div>
      <button onClick={handleNewJoke} style={{
        padding: "10px 20px",
        border: "none",
        background: "#007bff",
        color: "#fff",
        borderRadius: "4px",
        cursor: "pointer",
        fontSize: "1em"
      }}>
        Get Another Joke
      </button>
    </div>
  );
}

export default JokeGenerator;