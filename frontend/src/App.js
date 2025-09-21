import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import VideoFeed from './components/VideoFeed';
import LearningStyleDemo from './components/LearningStyleDemo';
import AdaptiveVideoPlayer from './components/AdaptiveVideoPlayer';
import Analytics from './components/Analytics';

function App() {
  const [userId] = useState('user_' + Date.now());
  const [learningStyle, setLearningStyle] = useState('unknown');

  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <h1>🧠 EduFlow</h1>
          <div className="user-info">
            <span>Learning Style: {learningStyle}</span>
            <span>User: {userId.slice(-6)}</span>
          </div>
        </header>

        <Routes>
          <Route 
            path="/" 
            element={
              <VideoFeed 
                userId={userId} 
                learningStyle={learningStyle}
                setLearningStyle={setLearningStyle}
              />
            } 
          />
          <Route 
            path="/demo" 
            element={<LearningStyleDemo />} 
          />
          <Route 
            path="/analytics" 
            element={<Analytics userId={userId} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
