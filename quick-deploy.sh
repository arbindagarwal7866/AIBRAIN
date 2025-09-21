#!/bin/bash
echo "🚀 Quick Deploy EduFlow for Demo..."

# Install all dependencies
cd backend && npm install
cd ../frontend && npm install
cd ../ai-service && pip install -r requirements.txt

# Create sample data
cd ../backend
node -e "
const { generateDemoInteractions } = require('./demo-data-generator');
global.interactions = [];
global.interactions.push(...generateDemoInteractions('demo_visual'));
global.interactions.push(...generateDemoInteractions('demo_auditory'));  
global.interactions.push(...generateDemoInteractions('demo_kinesthetic'));
console.log('Demo data generated!');
"

echo "✅ Ready for demo!"
echo "Run: ./start-all.sh to begin"