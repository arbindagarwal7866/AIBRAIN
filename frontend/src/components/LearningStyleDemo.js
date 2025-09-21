import React, { useState } from 'react';
import AdaptiveVideoPlayer from './AdaptiveVideoPlayer';

const LearningStyleDemo = () => {
  const [selectedStyle, setSelectedStyle] = useState('visual');
  
  const sampleVideo = {
    id: 'demo-1',
    title: 'Physics: Understanding Gravity',
    description: 'Learn how gravity works with visual demonstrations',
    videoUrl: '/sample-videos/gravity.mp4',
    category: 'Physics',
    difficulty: 'Beginner',
    transcript: 'Gravity is a fundamental force that attracts objects with mass toward each other...'
  };

  const demoStyles = ['visual', 'auditory', 'kinesthetic'];

  return (
    <div className="learning-style-demo">
      <div className="demo-header">
        <h2>🧠 Learning Style Adaptation Demo</h2>
        <p>See how the same video adapts to different learning styles</p>
        
        <div className="style-selector">
          {demoStyles.map(style => (
            <button
              key={style}
              className={`style-btn ${selectedStyle === style ? 'active' : ''}`}
              onClick={() => setSelectedStyle(style)}
            >
              {style.charAt(0).toUpperCase() + style.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="demo-comparison">
        <div className="demo-video">
          <h3>Adapted for: {selectedStyle} learners</h3>
          <AdaptiveVideoPlayer
            video={sampleVideo}
            userId="demo-user"
            learningStyle={selectedStyle}
            setLearningStyle={() => {}}
            onNext={() => {}}
            onPrev={() => {}}
            canGoNext={false}
            canGoPrev={false}
          />
        </div>

        <div className="adaptation-explanation">
          <h4>Adaptations for {selectedStyle} learners:</h4>
          {selectedStyle === 'visual' && (
            <ul>
              <li>📊 Enhanced visual elements and diagrams</li>
              <li>📝 Transcript with timestamps</li>
              <li>🎨 Key concepts highlighted visually</li>
              <li>📋 Note-taking overlay enabled</li>
            </ul>
          )}
          {selectedStyle === 'auditory' && (
            <ul>
              <li>🔊 Minimized visual distractions</li>
              <li>🎧 Enhanced audio controls</li>
              <li>📈 Audio waveform display</li>
              <li>⚡ Playback speed controls</li>
            </ul>
          )}
          {selectedStyle === 'kinesthetic' && (
            <ul>
              <li>📊 Content broken into micro-segments</li>
              <li>✅ Interaction checkpoints</li>
              <li>👋 Gesture controls enabled</li>
              <li>📈 Progress shown in small chunks</li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default LearningStyleDemo;