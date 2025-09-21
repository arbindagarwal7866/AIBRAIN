import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Play, Pause, SkipForward, SkipBack, Brain, Eye, Volume2, Hand } from 'lucide-react';

const AdaptiveVideoPlayer = ({ 
  video, 
  userId, 
  learningStyle, 
  setLearningStyle, 
  onNext, 
  onPrev, 
  canGoNext, 
  canGoPrev 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [adaptations, setAdaptations] = useState({});
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [interactions, setInteractions] = useState([]);
  
  const videoRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (learningStyle !== 'unknown') {
      fetchAdaptations();
    }
  }, [learningStyle, video]);

  const trackInteraction = async (action, data = {}) => {
    const interaction = {
      userId,
      videoId: video.id,
      action,
      timestamp: Date.now(),
      data: {
        currentTime: currentTime,
        ...data
      }
    };

    try {
      await axios.post('http://localhost:5000/api/analytics/track', interaction);
      setInteractions(prev => [...prev, interaction]);
      
      // Analyze learning style after sufficient interactions
      if (interactions.length > 4 && interactions.length % 5 === 0) {
        analyzeLearningStyle();
      }
    } catch (error) {
      console.error('Error tracking interaction:', error);
    }
  };

  const analyzeLearningStyle = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/analytics/analyze-learning-style', {
        userId
      });
      
      if (response.data.learningStyle !== 'insufficient_data') {
        setLearningStyle(response.data.learningStyle);
      }
    } catch (error) {
      console.error('Error analyzing learning style:', error);
    }
  };

  const fetchAdaptations = async () => {
    try {
      const response = await axios.post('http://localhost:5001/optimize-for-learning-style', {
        learning_style: learningStyle,
        video_content: video
      });
      setAdaptations(response.data.optimizations);
    } catch (error) {
      console.error('Error fetching adaptations:', error);
    }
  };

  const handlePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        trackInteraction('pause', { duration: Date.now() - startTimeRef.current });
      } else {
        videoRef.current.play();
        startTimeRef.current = Date.now();
        trackInteraction('play');
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (newTime) => {
    if (videoRef.current) {
      const oldTime = currentTime;
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
      trackInteraction('seek', { from: oldTime, to: newTime });
    }
  };

  const handleVideoEnd = () => {
    trackInteraction('complete', { watchTime: duration });
    setIsPlaying(false);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration);
    }
  };

  // Adaptive UI based on learning style
  const getAdaptiveClassName = () => {
    const baseClass = 'adaptive-video-player';
    if (adaptations.ui_changes) {
      if (adaptations.ui_changes.minimize_visual_distractions) return `${baseClass} auditory-mode`;
      if (adaptations.ui_changes.highlight_visual_elements) return `${baseClass} visual-mode`;
      if (adaptations.ui_changes.break_into_micro_segments) return `${baseClass} kinesthetic-mode`;
    }
    return baseClass;
  };

  const renderLearningStyleIndicator = () => {
    const icons = {
      visual: <Eye className="learning-style-icon" />,
      auditory: <Volume2 className="learning-style-icon" />,
      kinesthetic: <Hand className="learning-style-icon" />,
      unknown: <Brain className="learning-style-icon" />
    };

    return (
      <div className="learning-style-indicator">
        {icons[learningStyle]}
        <span>{learningStyle}</span>
      </div>
    );
  };

  const renderAdaptiveFeatures = () => {
    if (!adaptations.ui_changes) return null;

    return (
      <div className="adaptive-features">
        {adaptations.ui_changes.show_transcript_with_timestamps && (
          <div className="transcript-panel">
            <h4>Transcript</h4>
            <p>{video.transcript}</p>
          </div>
        )}
        
        {adaptations.ui_changes.display_key_concepts_sidebar && (
          <div className="concepts-sidebar">
            <h4>Key Concepts</h4>
            <ul>
              <li>Gravitational Force</li>
              <li>Acceleration</li>
              <li>Mass vs Weight</li>
            </ul>
          </div>
        )}

        {adaptations.ui_changes.break_into_micro_segments && (
          <div className="segment-progress">
            <div className="segments">
              {[1,2,3,4,5].map(segment => (
                <div 
                  key={segment} 
                  className={`segment ${currentTime > (segment * duration/5) ? 'completed' : ''}`}
                >
                  {segment}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={getAdaptiveClassName()}>
      <div className="video-container">
        <video
          ref={videoRef}
          src={video.videoUrl}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleVideoEnd}
          onLoadedMetadata={() => setDuration(videoRef.current.duration)}
          className="main-video"
        />
        
        <div className="video-overlay">
          <div className="top-controls">
            {renderLearningStyleIndicator()}
            <button 
              className="analytics-toggle"
              onClick={() => setShowAnalytics(!showAnalytics)}
            >
              📊
            </button>
          </div>

          <div className="video-info">
            <h3>{video.title}</h3>
            <p>{video.description}</p>
            <div className="video-meta">
              <span className="category">{video.category}</span>
              <span className="difficulty">{video.difficulty}</span>
            </div>
          </div>

          <div className="bottom-controls">
            <div className="playback-controls">
              <button onClick={() => canGoPrev && onPrev()}>
                <SkipBack />
              </button>
              <button onClick={handlePlay} className="play-pause">
                {isPlaying ? <Pause /> : <Play />}
              </button>
              <button onClick={() => canGoNext && onNext()}>
                <SkipForward />
              </button>
            </div>

            <div className="progress-bar">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={(e) => handleSeek(e.target.value)}
                className="time-slider"
              />
              <span className="time-display">
                {Math.floor(currentTime)}s / {Math.floor(duration)}s
              </span>
            </div>
          </div>
        </div>
      </div>

      {renderAdaptiveFeatures()}

      {showAnalytics && (
        <div className="analytics-overlay">
          <div className="analytics-content">
            <h4>Learning Analytics</h4>
            <div className="analytics-grid">
              <div className="metric">
                <span className="metric-label">Interactions</span>
                <span className="metric-value">{interactions.length}</span>
              </div>
              <div className="metric">
                <span className="metric-label">Learning Style</span>
                <span className="metric-value">{learningStyle}</span>
              </div>
              <div className="metric">
                <span className="metric-label">Completion</span>
                <span className="metric-value">
                  {Math.round((currentTime / duration) * 100)}%
                </span>
              </div>
            </div>
            <button onClick={() => setShowAnalytics(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdaptiveVideoPlayer;