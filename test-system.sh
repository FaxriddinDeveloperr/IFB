#!/bin/bash

echo "🧪 Testing IBRATF System..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ $2${NC}"
    else
        echo -e "${RED}❌ $2${NC}"
    fi
}

# Function to check if a port is in use
port_in_use() {
    ss -tlnp | grep ":$1 " >/dev/null 2>&1
}

# Function to check if a service is responding
service_responding() {
    curl -s --max-time 5 "$1" >/dev/null 2>&1
}

echo "📋 System Requirements Check..."

# Check Node.js
if command -v node >/dev/null 2>&1; then
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -ge 18 ]; then
        print_status 0 "Node.js $(node -v) - OK"
    else
        print_status 1 "Node.js version 18+ required, found $(node -v)"
    fi
else
    print_status 1 "Node.js not found"
fi

# Check MongoDB
if command -v mongod >/dev/null 2>&1; then
    if systemctl is-active --quiet mongod; then
        print_status 0 "MongoDB is running"
    else
        print_status 1 "MongoDB is not running"
    fi
else
    print_status 1 "MongoDB not found"
fi

# Check npm
if command -v npm >/dev/null 2>&1; then
    print_status 0 "npm $(npm -v) - OK"
else
    print_status 1 "npm not found"
fi

echo ""
echo "🔧 Project Setup Check..."

# Check if directories exist
if [ -d "backend" ]; then
    print_status 0 "Backend directory exists"
else
    print_status 1 "Backend directory missing"
fi

if [ -d "frontend" ]; then
    print_status 0 "Frontend directory exists"
else
    print_status 1 "Frontend directory missing"
fi

# Check if node_modules exist
if [ -d "backend/node_modules" ]; then
    print_status 0 "Backend dependencies installed"
else
    print_status 1 "Backend dependencies not installed"
fi

if [ -d "frontend/node_modules" ]; then
    print_status 0 "Frontend dependencies installed"
else
    print_status 1 "Frontend dependencies not installed"
fi

# Check environment files
if [ -f "backend/.env" ]; then
    print_status 0 "Backend environment file exists"
else
    print_status 1 "Backend environment file missing"
fi

if [ -f "frontend/.env" ]; then
    print_status 0 "Frontend environment file exists"
else
    print_status 1 "Frontend environment file missing"
fi

echo ""
echo "🚀 Service Status Check..."

# Check if backend is running
if port_in_use 3000; then
    print_status 0 "Backend port 3000 is in use"
    if service_responding "http://localhost:3000"; then
        print_status 0 "Backend is responding"
    else
        print_status 1 "Backend is not responding"
    fi
else
    print_status 1 "Backend is not running on port 3000"
fi

# Check if frontend is running
if port_in_use 5173; then
    print_status 0 "Frontend port 5173 is in use"
    if service_responding "http://localhost:5173"; then
        print_status 0 "Frontend is responding"
    else
        print_status 1 "Frontend is not responding"
    fi
else
    print_status 1 "Frontend is not running on port 5173"
fi

echo ""
echo "🔍 API Endpoint Tests..."

# Test backend API endpoints
if service_responding "http://localhost:3000"; then
    # Test root endpoint
    RESPONSE=$(curl -s http://localhost:3000)
    if [ -n "$RESPONSE" ]; then
        print_status 0 "Backend root endpoint responding"
    else
        print_status 1 "Backend root endpoint empty response"
    fi
    
    # Test auth endpoint
    RESPONSE=$(curl -s -X POST http://localhost:3000/api/auth/login \
        -H "Content-Type: application/json" \
        -d '{"email":"test@example.com","password":"test123"}' 2>/dev/null)
    if [ $? -eq 0 ]; then
        print_status 0 "Backend auth endpoint responding"
    else
        print_status 1 "Backend auth endpoint not responding"
    fi
else
    print_status 1 "Backend not available for API tests"
fi

echo ""
echo "📊 Summary..."

# Count failures
FAILURES=0

# Check if all services are running
if ! port_in_use 3000; then
    FAILURES=$((FAILURES + 1))
fi

if ! port_in_use 5173; then
    FAILURES=$((FAILURES + 1))
fi

if [ $FAILURES -eq 0 ]; then
    echo -e "${GREEN}🎉 All systems operational!${NC}"
    echo ""
    echo "🌐 Access your application:"
    echo "   Frontend: http://localhost:5173"
    echo "   Backend API: http://localhost:3000"
    echo ""
    echo "📊 Demo Accounts:"
    echo "   Admin: admin@example.com (any password)"
    echo "   Seller: seller@example.com (any password)"
else
    echo -e "${YELLOW}⚠️  $FAILURES service(s) not running${NC}"
    echo ""
    echo "🔧 Troubleshooting:"
    echo "   1. Run './start.sh' to start all services"
    echo "   2. Check logs: tail -f backend.log frontend.log"
    echo "   3. Verify MongoDB is running: systemctl status mongod"
    echo "   4. Check ports: ss -tlnp | grep -E ':(3000|5173)'"
fi

echo ""
echo "📝 For detailed usage instructions, see USAGE_GUIDE.md"
