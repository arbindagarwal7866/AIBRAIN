// backend/demo-data-generator.js
const generateDemoInteractions = (userId) => {
  const interactions = [];
  const baseTime = Date.now() - 300000; // 5 minutes ago

  // Simulate visual learner patterns
  if (userId.includes('visual')) {
    for (let i = 0; i < 15; i++) {
      interactions.push({
        id: Date.now() + i,
        userId,
        videoId: '1',
        action: 'pause',
        timestamp: baseTime + (i * 10000),
        data: { currentTime: i * 3, duration: 2000 }
      });
    }
    
    // Add replays
    for (let i = 0; i < 3; i++) {
      interactions.push({
        id: Date.now() + i + 100,
        userId,
        videoId: '1',
        action: 'replay',
        timestamp: baseTime + (i * 20000),
        data: { section: 'visual_element' }
      });
    }
  }
  
  // Simulate auditory learner patterns
  if (userId.includes('auditory')) {
    // Fewer pauses, more completions
    for (let i = 0; i < 5; i++) {
      interactions.push({
        id: Date.now() + i,
        userId,
        videoId: '2',
        action: 'pause',
        timestamp: baseTime + (i * 30000),
        data: { currentTime: i * 9 }
      });
    }
    
    interactions.push({
      id: Date.now() + 200,
      userId,
      videoId: '2',
      action: 'complete',
      timestamp: baseTime + 200000,
      data: { watchTime: 45 }
    });
  }
  
  // Simulate kinesthetic learner patterns
  if (userId.includes('kinesthetic')) {
    // Lots of seeking and short pauses
    for (let i = 0; i < 25; i++) {
      interactions.push({
        id: Date.now() + i,
        userId,
        videoId: '3',
        action: 'seek',
        timestamp: baseTime + (i * 5000),
        data: { from: i * 2, to: i * 2 + 5 }
      });
    }
    
    for (let i = 0; i < 20; i++) {
      interactions.push({
        id: Date.now() + i + 300,
        userId,
        videoId: '3',
        action: 'pause',
        timestamp: baseTime + (i * 7000),
        data: { currentTime: i * 3, duration: 1000 }
      });
    }
  }
  
  return interactions;
};

module.exports = { generateDemoInteractions };