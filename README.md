# IBRATF Dialer - AI Agent Call Management System

A comprehensive call management system built with NestJS backend and React frontend, featuring automated dialing, lead management, and seller availability tracking.

## 🚀 Features

- **User Authentication**: Admin and Seller role-based access
- **Lead Management**: CSV import, status tracking, and campaign management
- **Automated Dialing**: AI-powered call distribution system
- **Real-time Monitoring**: Live campaign status and call logs
- **Seller Dashboard**: Availability management and profile settings
- **Admin Dashboard**: Comprehensive overview and campaign control
- **WebSocket Support**: Real-time updates and notifications

## 🏗️ Architecture

- **Backend**: NestJS with MongoDB, JWT authentication, WebSocket support
- **Frontend**: React with TypeScript, Tailwind CSS, Vite
- **Database**: MongoDB with Mongoose ODM
- **Real-time**: Socket.io for WebSocket connections
- **External APIs**: Twilio integration for voice calls

## 📋 Prerequisites

- Node.js 18+ 
- MongoDB 5+
- npm or yarn
- Git

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd IBRATF
```

### 2. Backend Setup
```bash
cd backend
npm install
cp env.example .env
# Edit .env with your configuration
npm run build
```

### 3. Frontend Setup
```bash
cd frontend
npm install
cp env.example .env
# Edit .env with your configuration
npm run build
```

## ⚙️ Configuration

### Backend Environment Variables (.env)
```env
# Database Configuration
MONGO_URI=mongodb://localhost:27017/ibratf

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=3000

# Twilio Configuration (if using Twilio)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Redis Configuration (if using Redis)
REDIS_URL=redis://localhost:6379
```

### Frontend Environment Variables (.env)
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/
```

## 🚀 Running the Application

### Development Mode

#### Backend
```bash
cd backend
npm run start:dev
```

#### Frontend
```bash
cd frontend
npm run dev
```

### Production Mode

#### Backend
```bash
cd backend
npm run build
npm run start:prod
```

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 📱 Usage

### Demo Accounts
- **Admin**: admin@example.com (any password)
- **Seller**: seller@example.com (any password)

### Features
1. **Login**: Access the system with demo credentials
2. **Admin Dashboard**: 
   - Import leads via CSV
   - Monitor campaign status
   - View call logs and statistics
   - Start/stop campaigns
3. **Seller Dashboard**:
   - Set availability status
   - Configure phone number
   - Receive transferred calls

## 🔧 Development

### Backend Structure
```
backend/
├── src/
│   ├── auth/           # Authentication & authorization
│   ├── users/          # User management
│   ├── sellers/        # Seller profiles & availability
│   ├── leads/          # Lead management & CSV import
│   ├── dialer/         # Campaign & call management
│   ├── logs/           # Call logging & monitoring
│   ├── twilio/         # Twilio integration
│   ├── ws/             # WebSocket gateway
│   └── schemas/        # MongoDB schemas
```

### Frontend Structure
```
frontend/
├── src/
│   ├── pages/          # Page components
│   ├── components/     # Reusable components
│   ├── assets/         # Static assets
│   └── styles/         # CSS & styling
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test
npm run test:e2e
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 📦 Build & Deploy

### Backend
```bash
cd backend
npm run build
```

### Frontend
```bash
cd frontend
npm run build
```

## 🔒 Security Features

- JWT-based authentication
- Role-based access control
- Input validation and sanitization
- Secure password hashing with bcrypt
- CORS configuration
- Environment variable protection

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Leads
- `GET /api/leads` - List leads
- `POST /api/leads/import` - Import CSV

### Campaigns
- `POST /api/dialer/start/:id` - Start campaign
- `POST /api/dialer/stop/:id` - Stop campaign

### Sellers
- `GET /api/sellers/me` - Get seller profile
- `POST /api/sellers/me` - Update profile
- `POST /api/sellers/me/availability` - Set availability

### Logs
- `GET /api/logs` - Get call logs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the repository.

## 🔄 Changelog

### v1.0.0
- Initial release
- Basic authentication system
- Lead management
- Campaign dialing
- Seller dashboard
- Admin dashboard
- Real-time updates
