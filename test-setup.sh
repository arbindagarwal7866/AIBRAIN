#!/bin/bash
echo "🧪 Testing EduFlow Setup..."

# Test Backend
echo "Testing Backend API..."
curl -X GET http://localhost:5000/api/videos/feed

# Test AI Service
echo "Testing AI Service..."
curl -X POST http://localhost:5001/analyze-content \
  -H "Content-Type: application/json" \
  -d '{"transcript":"This is a test educational content about physics and gravity"}'

# Generate Demo Data
echo "Generating Demo Data..."
curl -X POST http://localhost:5000/api/analytics/demo/generate-interactions \
  -H "Content-Type: application/json" \
  -d '{"userId":"demo_user", "learningStyle":"visual"}'

echo "✅ All tests completed!"