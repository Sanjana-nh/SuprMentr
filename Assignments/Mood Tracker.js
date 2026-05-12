// 1. IMPORT REACT AND THE USESTATE HOOK
import React, { useState } from 'react';
import './App.css'; // Import our custom styles

// 2. DEFINE MOOD DATA
// An array of objects, where each object has a name, emoji, and description.
const moods = [
  { name: 'Happy', emoji: '😊', description: 'Feeling great, positive, and full of energy!' },
  { name: 'Sad', emoji: '😢', description: 'Feeling down, unmotivated, or a bit blue.' },
  { name: 'Anxious', emoji: '😟', description: 'Feeling worried, uneasy, or stressed about something.' },
  { name: 'Calm', emoji: '😌', description: 'Feeling peaceful, relaxed, and at ease.' },
  { name: 'Excited', emoji: '🤩', description: 'Feeling enthusiastic, eager, and full of anticipation!' }
];

function App() {
  // 3. INITIALIZE STATE
  // The 'useState' hook creates a piece of state called 'currentMood'.
  // Its initial value is 'null' because no mood is selected yet.
  // 'setCurrentMood' is the function we use to update 'currentMood'.
  const [currentMood, setCurrentMood] = useState(null);

  // 4. FUNCTION TO HANDLE MOOD SELECTION
  // This function is called when a mood button is clicked.
  const handleMoodSelect = (mood) => {
    // We call setCurrentMood to update the state with the selected mood object.
    setCurrentMood(mood);
  };

  // 5. RENDER THE UI
  return (
    <div className="App">
      <header className="App-header">
        <h1>My Mood Tracker</h1>
        <p>How are you feeling today?</p>
      </header>

      <main className="mood-container">
        {/* 6. MOOD SELECTION BUTTONS */}
        <div className="mood-buttons">
          {moods.map((mood) => (
            <button
              key={mood.name} // Unique key is required for mapped lists
              onClick={() => handleMoodSelect(mood)} // Pass the mood object to the handler
              // Dynamic class: Add 'selected' if this is the current mood
              className={`mood-button ${currentMood && currentMood.name === mood.name ? 'selected' : ''}`}
            >
              <span className="mood-emoji" role="img" aria-label={mood.name}>
                {mood.emoji}
              </span>
              <span className="mood-name">{mood.name}</span>
            </button>
          ))}
        </div>

        {/* 7. CONDITIONAL UI UPDATE BASED ON STATE */}
        {/* If 'currentMood' is not null (a mood is selected), display the details */}
        {currentMood && (
          <div className="mood-details">
            <h2>
              You are feeling: <span className="selected-mood-name">{currentMood.name}</span> {currentMood.emoji}
            </h2>
            <p className="mood-description">{currentMood.description}</p>
            {/* dynamic background color based on mood could be added here */}
          </div>
        )}

        {/* If 'currentMood' is null (no mood selected), display a prompt */}
        {!currentMood && (
          <div className="mood-prompt">
            <p>Please select a mood from the buttons above.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;