#!/bin/bash

echo "🚀 Starting IBRATF Dialer System..."

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check if a port is in use
port_in_use() {
    ss -tlnp | grep ":$1 " >/dev/null 2>&1
}

# Check if MongoDB is running
if ! command_exists mongod; then
    echo "❌ MongoDB is not installed or not in PATH"
    echo "Please install MongoDB and start the service"
    exit 1
fi

# Check if Node.js is installed
if ! command_exists node; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js 18+ to continue"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Prerequisites check passed"

# Create environment files if they don't exist
if [ ! -f "backend/.env" ]; then
    echo "📝 Creating backend environment file..."
    cp backend/env.example backend/.env
    echo "⚠️  Please edit backend/.env with your configuration"
fi

if [ ! -f "frontend/.env" ]; then
    echo "📝 Creating frontend environment file..."
    cp frontend/env.example frontend/.env
    echo "⚠️  Please edit frontend/.env with your configuration"
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd frontend && npm install && cd ..
fi

# Build both projects
echo "🔨 Building projects..."
cd backend && npm run build && cd ..
cd frontend && npm run build && cd ..

echo "✅ Build completed successfully"

# Seed database
echo "🌱 Seeding database..."
cd backend && node seed-db.js && cd ..

echo "✅ Database seeded successfully"

# Kill any existing processes on ports 3000 and 5173
echo "🔄 Stopping any existing services..."
pkill -f "nest start" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true
sleep 2

# Start backend in background
echo "🚀 Starting backend server..."
cd backend
npm run start:dev > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Wait for backend to start
echo "⏳ Waiting for backend to start..."
for i in {1..30}; do
    if port_in_use 3000; then
        echo "✅ Backend is running on port 3000"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "❌ Backend failed to start"
        echo "Check backend.log for details"
        exit 1
    fi
    sleep 1
done

# Start frontend in background
echo "🚀 Starting frontend server..."
cd frontend
npm run dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

# Wait for frontend to start
echo "⏳ Waiting for frontend to start..."
for i in {1..30}; do
    if port_in_use 5173; then
        echo "✅ Frontend is running on port 5173"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "❌ Frontend failed to start"
        echo "Check frontend.log for details"
        exit 1
    fi
    sleep 1
done

echo ""
echo "🎉 IBRATF Dialer System is now running!"
echo "🌐 Backend API: http://localhost:3000"
echo "🎨 Frontend: http://localhost:5173"
echo ""
echo "📊 Demo Accounts:"
echo "   Admin: faxriddin@ibratf.com / admin123"
echo "   Seller: seller@example.com / seller123"
echo ""
echo "📝 Logs:"
echo "   Backend: tail -f backend.log"
echo "   Frontend: tail -f frontend.log"
echo ""
echo "Press Ctrl+C to stop both services"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping services..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    pkill -f "nest start" 2>/dev/null || true
    pkill -f "vite" 2>/dev/null || true
    echo "✅ Services stopped"
    exit 0
}

# Set trap to cleanup on exit
trap cleanup SIGINT SIGTERM

# Wait for both processes
wait
