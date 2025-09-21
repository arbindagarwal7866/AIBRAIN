const express = require('express');
const router = express.Router();

// ==========================
// Track real user interactions
// ==========================
router.post('/interactions/track', (req, res) => {
  try {
    const { userId, videoId, action, timestamp, data } = req.body;
    
    const interaction = {
      id: Date.now().toString(),
      userId: userId || 'anonymous',
      videoId,
      action, // 'play', 'pause', 'seek', 'replay', 'complete'
      timestamp: timestamp || Date.now(),
      data, // Additional data like seek position, pause duration, etc.
      createdAt: new Date()
    };

    if (!global.interactions) global.interactions = [];
    global.interactions.push(interaction);

    res.json({ message: 'Interaction tracked', interaction });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================
// Generate demo interactions
// ==========================
router.post('/demo/generate-interactions', (req, res) => {
  try {
    const { userId, learningStyle } = req.body;
    const { generateDemoInteractions } = require('../demo-data-generator');
  
    const demoUserId = `${userId}_demo_${learningStyle}`;
    const interactions = generateDemoInteractions(demoUserId);
  
    if (!global.interactions) global.interactions = [];
    global.interactions.push(...interactions);
  
    res.json({ 
      message: `Generated ${interactions.length} demo interactions for ${learningStyle} learner`,
      userId: demoUserId,
      interactions: interactions.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================
// Get user interactions
// ==========================
router.get('/interactions/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const userInteractions = (global.interactions || []).filter(i => i.userId === userId);
    res.json(userInteractions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================
// Analyze learning style
// ==========================
router.post('/analyze-learning-style', (req, res) => {
  try {
    const { userId } = req.body;
    const userInteractions = (global.interactions || []).filter(i => i.userId === userId);
    
    const analysis = analyzeLearningStyle(userInteractions);
    
    res.json({
      userId,
      learningStyle: analysis.style,
      confidence: analysis.confidence,
      recommendations: analysis.recommendations,
      patterns: analysis.patterns
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==========================
// Learning style detection
// ==========================
function analyzeLearningStyle(interactions) {
  if (interactions.length < 5) {
    return {
      style: 'insufficient_data',
      confidence: 0,
      recommendations: ['Watch more videos to detect your learning style'],
      patterns: {}
    };
  }

  let visualScore = 0;
  let auditoryScore = 0;
  let kinestheticScore = 0;

  const pauses = interactions.filter(i => i.action === 'pause').length;
  const seeks = interactions.filter(i => i.action === 'seek').length;
  const replays = interactions.filter(i => i.action === 'replay').length;
  const completions = interactions.filter(i => i.action === 'complete').length;

  // Visual learner patterns
  if (pauses > interactions.length * 0.3) visualScore += 30;
  if (replays > 2) visualScore += 25;
  if (seeks > interactions.length * 0.2) visualScore += 20;

  // Auditory learner patterns  
  if (pauses < interactions.length * 0.15) auditoryScore += 30;
  if (completions > interactions.length * 0.7) auditoryScore += 25;
  if (seeks < interactions.length * 0.1) auditoryScore += 20;

  // Kinesthetic learner patterns
  if (seeks > interactions.length * 0.4) kinestheticScore += 30;
  if (pauses > interactions.length * 0.4) kinestheticScore += 25;
  if (replays < 1) kinestheticScore += 15;

  const maxScore = Math.max(visualScore, auditoryScore, kinestheticScore);
  let detectedStyle = 'mixed';
  
  if (maxScore === visualScore && visualScore > 50) detectedStyle = 'visual';
  else if (maxScore === auditoryScore && auditoryScore > 50) detectedStyle = 'auditory';  
  else if (maxScore === kinestheticScore && kinestheticScore > 50) detectedStyle = 'kinesthetic';

  return {
    style: detectedStyle,
    confidence: Math.min((maxScore / 75) * 100, 100),
    recommendations: getRecommendations(detectedStyle),
    patterns: {
      pauses,
      seeks,
      replays,
      completions,
      scores: { visualScore, auditoryScore, kinestheticScore }
    }
  };
}

function getRecommendations(style) {
  const recommendations = {
    visual: [
      'Focus on videos with diagrams and visual demonstrations',
      'Use note-taking features for key visual concepts',
      'Pause frequently to process visual information'
    ],
    auditory: [
      'Listen to explanation-heavy educational content',
      'Try audio-only mode for better focus',
      'Discuss concepts with others to reinforce learning'
    ],
    kinesthetic: [
      'Look for hands-on demonstration videos',
      'Take frequent breaks between video segments',
      'Try to practice concepts immediately after watching'
    ],
    mixed: [
      'Experiment with different learning approaches',
      'Mix visual, auditory, and practical content',
      'Continue watching to refine your learning style'
    ]
  };
  
  return recommendations[style] || recommendations.mixed;
}

module.exports = router;