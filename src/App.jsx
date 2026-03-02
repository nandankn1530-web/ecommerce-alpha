import { useState } from 'react';
import './App.css';

function Name() {
  // Initialize state with an empty string
  const [name, setName] = useState('');

  const handleChange = (event) => {
    setName(event.target.value);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>Enter your name:</h3>
      <input 
        type="text" 
        value={name} 
        onChange={handleChange} 
        placeholder="Type here..." 
      />
      {name && <p>Hello, {name}!</p>}
    </div>
  );
}

function App() {
  return (
    <> 
      <Name />
    </>
  );
}

export default App;

