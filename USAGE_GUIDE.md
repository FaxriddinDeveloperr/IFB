# 🚀 IBRATF Dialer - Complete Usage Guide

## 📋 Table of Contents
1. [System Overview](#system-overview)
2. [Quick Start](#quick-start)
3. [Installation](#installation)
4. [Configuration](#configuration)
5. [Running the System](#running-the-system)
6. [Using the Application](#using-the-application)
7. [Development](#development)
8. [Troubleshooting](#troubleshooting)
9. [API Reference](#api-reference)
10. [Deployment](#deployment)

## 🎯 System Overview

IBRATF Dialer is a comprehensive AI-powered call management system with the following features:

### Core Features
- **User Authentication**: Role-based access (Admin/Seller)
- **Lead Management**: CSV import and status tracking
- **Automated Dialing**: AI-powered call distribution
- **Real-time Monitoring**: Live campaign status and call logs
- **Seller Dashboard**: Availability management
- **Admin Dashboard**: Comprehensive overview and control
- **WebSocket Support**: Real-time updates

### Technology Stack
- **Backend**: NestJS with TypeScript, MongoDB, JWT authentication
- **Frontend**: React with TypeScript, Tailwind CSS, Vite
- **Database**: MongoDB with Mongoose ODM
- **Real-time**: Socket.io for WebSocket connections
- **External APIs**: Twilio integration for voice calls

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB 5+
- Git

### 1. Clone and Setup
```bash
git clone <repository-url>
cd IBRATF
chmod +x start.sh test-system.sh
```

### 2. Start the System
```bash
./start.sh
```

### 3. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000

### 4. Login with Demo Accounts
- **Admin**: admin@example.com (any password)
- **Seller**: seller@example.com (any password)

## 🛠️ Installation

### Manual Installation

#### 1. Backend Setup
```bash
cd backend
npm install
cp env.example .env
# Edit .env with your configuration
npm run build
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
cp env.example .env
# Edit .env with your configuration
npm run build
```

#### 3. Database Setup
```bash
# Start MongoDB (if not running)
sudo systemctl start mongod

# Or manually
mongod
```

## ⚙️ Configuration

### Backend Environment (.env)
```env
# Database Configuration
MONGO_URI=mongodb://localhost:27017/ibratf

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=3000

# Twilio Configuration (optional)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Redis Configuration (optional)
REDIS_URL=redis://localhost:6379
```

### Frontend Environment (.env)
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/
VITE_WS_URL=ws://localhost:3000
```

## 🚀 Running the System

### Automated Start (Recommended)
```bash
./start.sh
```

### Manual Start

#### Terminal 1 - Backend
```bash
cd backend
npm run start:dev
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

### Production Mode
```bash
# Backend
cd backend
npm run build
npm run start:prod

# Frontend
cd frontend
npm run build
npm run preview
```

## 🎮 Using the Application

### Admin Dashboard

#### 1. Login
- Access http://localhost:5173
- Use admin@example.com with any password
- You'll be redirected to the admin dashboard

#### 2. Lead Management
- **Import Leads**: Upload CSV files with lead data
- **View Leads**: See all imported leads with status
- **Filter/Search**: Find specific leads

#### 3. Campaign Management
- **Start Campaign**: Begin automated dialing
- **Stop Campaign**: Pause or end campaigns
- **Monitor Progress**: Real-time campaign statistics

#### 4. Call Logs
- **View Logs**: See all call attempts and results
- **Filter by Date**: Search specific time periods
- **Export Data**: Download call statistics

### Seller Dashboard

#### 1. Login
- Use seller@example.com with any password
- Access seller-specific features

#### 2. Availability Management
- **Set Status**: Available/Busy/Offline
- **Phone Configuration**: Set your phone number
- **Profile Settings**: Update personal information

#### 3. Call Management
- **Receive Calls**: Get transferred calls from system
- **Call History**: View your call statistics
- **Performance Metrics**: Track your success rates

## 🔧 Development

### Project Structure
```
IBRATF/
├── backend/                 # NestJS Backend
│   ├── src/
│   │   ├── auth/           # Authentication
│   │   ├── users/          # User management
│   │   ├── sellers/        # Seller profiles
│   │   ├── leads/          # Lead management
│   │   ├── dialer/         # Campaign management
│   │   ├── logs/           # Call logging
│   │   ├── twilio/         # Twilio integration
│   │   └── ws/             # WebSocket gateway
│   └── schemas/            # MongoDB schemas
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   └── assets/         # Static assets
│   └── public/             # Public files
└── docs/                   # Documentation
```

### Development Commands

#### Backend
```bash
cd backend
npm run build          # Build the project
npm run start:dev      # Start in development mode
npm run start:prod     # Start in production mode
npm run test           # Run tests
npm run test:e2e       # Run end-to-end tests
```

#### Frontend
```bash
cd frontend
npm run build          # Build the project
npm run dev            # Start development server
npm run preview        # Preview production build
npm run test           # Run tests
```

### Code Quality
```bash
# Backend linting
cd backend
npm run lint

# Frontend linting
cd frontend
npm run lint
```

## 🔍 Troubleshooting

### Common Issues

#### 1. Backend Not Starting
```bash
# Check MongoDB connection
mongo --eval "db.runCommand('ping')"

# Check backend logs
tail -f backend.log

# Verify environment variables
cat backend/.env
```

#### 2. Frontend Not Loading
```bash
# Check if backend is running
curl http://localhost:3000

# Check frontend logs
tail -f frontend.log

# Verify API configuration
cat frontend/.env
```

#### 3. Database Connection Issues
```bash
# Start MongoDB
sudo systemctl start mongod

# Check MongoDB status
sudo systemctl status mongod

# Test connection
mongo --eval "use ibratf; db.stats()"
```

#### 4. Port Conflicts
```bash
# Check what's using the ports
ss -tlnp | grep :3001
ss -tlnp | grep :5173

# Kill conflicting processes
pkill -f "nest start"
pkill -f "vite"
```

### Log Files
- **Backend**: `backend.log`
- **Frontend**: `frontend.log`
- **MongoDB**: `/var/log/mongodb/mongod.log`

### Performance Issues
```bash
# Monitor system resources
htop

# Check Node.js processes
ps aux | grep node

# Monitor MongoDB
mongo --eval "db.serverStatus()"
```

## 📡 API Reference

### Authentication Endpoints

#### POST /api/auth/login
```json
{
  "email": "user@example.com",
  "password": "password"
}
```

#### POST /api/auth/register
```json
{
  "email": "user@example.com",
  "password": "password",
  "role": "admin"
}
```

### Lead Management

#### GET /api/leads
Get all leads with pagination and filtering

#### POST /api/leads/import
Upload CSV file with lead data

#### PUT /api/leads/:id
Update lead status

### Campaign Management

#### POST /api/dialer/start/:id
Start a campaign

#### POST /api/dialer/stop/:id
Stop a campaign

#### GET /api/dialer/status
Get campaign status

### Seller Management

#### GET /api/sellers/me
Get seller profile

#### POST /api/sellers/me
Update seller profile

#### POST /api/sellers/me/availability
Set availability status

### Call Logs

#### GET /api/logs
Get call logs with filtering

#### GET /api/logs/statistics
Get call statistics

## 🚀 Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d

# Stop services
docker-compose down
```

### Production Deployment

#### 1. Environment Setup
```bash
# Set production environment variables
export NODE_ENV=production
export MONGO_URI=mongodb://your-production-mongo
export JWT_SECRET=your-production-secret
```

#### 2. Build Applications
```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

#### 3. Start Services
```bash
# Backend
cd backend
npm run start:prod

# Frontend (serve static files)
cd frontend/dist
npx serve -s . -l 80
```

### Monitoring
```bash
# Use PM2 for process management
npm install -g pm2

# Start with PM2
pm2 start backend/dist/main.js --name "ibratf-backend"
pm2 start "npx serve -s frontend/dist -l 80" --name "ibratf-frontend"

# Monitor
pm2 status
pm2 logs
```

## 📞 Support

### Getting Help
1. Check the troubleshooting section
2. Review log files
3. Test individual components
4. Check system requirements

### Useful Commands
```bash
# Test system health
./test-system.sh

# View real-time logs
tail -f backend.log frontend.log

# Check system status
systemctl status mongod
ss -tlnp | grep -E ":(3000|5173)"
```

### Contact
For additional support, please refer to the project documentation or create an issue in the repository.

---

**🎉 Congratulations! You're now ready to use the IBRATF Dialer system.**
