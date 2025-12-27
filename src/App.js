import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import InputForm from './components/InputForm';
import Results from './components/Results';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '2rem', height: '2rem', background: '#06b6d4', borderRadius: '50%' }}></div>
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 600 }}>PureCheck AI</h1>
        </header>
        <Routes>
          <Route path="/" element={<InputForm />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
