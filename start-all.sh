#!/bin/bash
echo "🚀 Starting EduFlow Development Environment..."

# Start Backend
cd backend
npm run dev &
BACKEND_PID=$!

# Start AI Service
cd ../ai-service
python app.py &
AI_PID=$!

# Start Frontend
cd ../frontend
npm start &
FRONTEND_PID=$!

echo "✅ All services started!"
echo "📱 Frontend: http://localhost:3000"
echo "🔗 Backend: http://localhost:5000"
echo "🧠 AI Service: http://localhost:5001"

# Wait for user input to stop all services
read -p "Press [Enter] to stop all services..."

# Kill all processes
kill $BACKEND_PID $AI_PID $FRONTEND_PID
echo "🛑 All services stopped!"