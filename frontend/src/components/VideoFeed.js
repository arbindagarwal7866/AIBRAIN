import React, { useState, useEffect } from 'react';
import AdaptiveVideoPlayer from './AdaptiveVideoPlayer';
import axios from 'axios';

const VideoFeed = ({ userId, learningStyle, setLearningStyle }) => {
  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/videos/feed');
      setVideos(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching videos:', error);
      setLoading(false);
    }
  };

  const nextVideo = () => {
    if (currentIndex < videos.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevVideo = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (loading) return <div className="loading">Loading educational content...</div>;
  if (videos.length === 0) return <div className="no-videos">No videos available</div>;

  return (
    <div className="video-feed">
      <AdaptiveVideoPlayer
        video={videos[currentIndex]}
        userId={userId}
        learningStyle={learningStyle}
        setLearningStyle={setLearningStyle}
        onNext={nextVideo}
        onPrev={prevVideo}
        canGoNext={currentIndex < videos.length - 1}
        canGoPrev={currentIndex > 0}
      />
    </div>
  );
};

export default VideoFeed;
