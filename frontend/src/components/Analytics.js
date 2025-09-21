import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Analytics = ({ userId }) => {
  const [interactions, setInteractions] = useState([]);
  const [learningStyleAnalysis, setLearningStyleAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [userId]);

  const fetchAnalytics = async () => {
    try {
      const [interactionsRes, analysisRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/analytics/interactions/${userId}`),
        axios.post('http://localhost:5000/api/analytics/analyze-learning-style', { userId })
      ]);

      setInteractions(interactionsRes.data);
      setLearningStyleAnalysis(analysisRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading analytics...</div>;

  return (
    <div className="analytics-dashboard">
      <h2>📊 Learning Analytics Dashboard</h2>
      
      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Learning Style Detection</h3>
          {learningStyleAnalysis && learningStyleAnalysis.learningStyle !== 'insufficient_data' ? (
            <div>
              <div className="learning-style-result">
                <span className="style-name">{learningStyleAnalysis.learningStyle}</span>
                <span className="confidence">
                  {Math.round(learningStyleAnalysis.confidence)}% confidence
                </span>
              </div>
              <div className="patterns">
                <h4>Detected Patterns:</h4>
                <ul>
                  <li>Pauses: {learningStyleAnalysis.patterns.pauses}</li>
                  <li>Seeks: {learningStyleAnalysis.patterns.seeks}</li>
                  <li>Replays: {learningStyleAnalysis.patterns.replays}</li>
                  <li>Completions: {learningStyleAnalysis.patterns.completions}</li>
                </ul>
              </div>
            </div>
          ) : (
            <p>Keep watching videos to detect your learning style!</p>
          )}
        </div>

        <div className="analytics-card">
          <h3>Interaction History</h3>
          <div className="interactions-list">
            {interactions.slice(-10).map((interaction, index) => (
              <div key={index} className="interaction-item">
                <span className="action">{interaction.action}</span>
                <span className="time">
                  {new Date(interaction.createdAt).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-card">
          <h3>Recommendations</h3>
          {learningStyleAnalysis?.recommendations ? (
            <ul>
              {learningStyleAnalysis.recommendations.map((rec, index) => (
                <li key={index}>{rec}</li>
              ))}
            </ul>
          ) : (
            <p>Watch more content to get personalized recommendations!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;