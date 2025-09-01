#!/bin/bash

echo "🌱 Seeding admin user..."

# Check if MongoDB is running
if ! command -v mongod >/dev/null 2>&1; then
    echo "❌ MongoDB is not installed or not in PATH"
    echo "Please install MongoDB and start the service"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node >/dev/null 2>&1; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js 18+ to continue"
    exit 1
fi

# Build backend if needed
if [ ! -d "backend/dist" ]; then
    echo "🔨 Building backend..."
    cd backend && npm run build && cd ..
fi

# Seed database
echo "🌱 Running database seeder..."
cd backend && node seed-db.js && cd ..

echo "✅ Admin user created successfully!"
echo "📊 Login credentials:"
echo "   Admin: faxriddin@ibratf.com / admin123"
echo "   Seller: seller@example.com / seller123"
