# BrightMinds School Management System - Setup Guide

## 🎯 Quick Start (5 Minutes)

### Option 1: Docker (Recommended)

1. **Prerequisites**
   - Install [Docker Desktop](https://www.docker.com/products/docker-desktop/)
   - Ensure Docker is running

2. **Clone & Start**
   ```bash
   cd p1
   docker-compose up --build
   ```

3. **Access Applications**
   - Parent Portal: http://localhost:3000
   - Admin Portal: http://localhost:3001
   - API: http://localhost:5000

4. **Login Credentials**
   
   Use these demo accounts:
   
   **Parent Portal:**
   - Email: `parent@demo.com`
   - Password: `password123`
   
   **Admin Portal:**
   - Email: `admin@demo.com`
   - Password: `password123`

---

## 🔧 Manual Setup (Development)

### Prerequisites
- Node.js 20 or higher
- MongoDB 7.0 or higher
- npm or yarn

### Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your settings
# MONGODB_URI=mongodb://localhost:27017/school_db
# JWT_SECRET=your-secret-key

# Start MongoDB (if not using Docker)
# Windows: mongod
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Run backend
npm run dev

# Backend will run on http://localhost:5000
```

### Parent Portal Setup

```bash
# Navigate to parent portal
cd parent-portal

# Install dependencies
npm install

# Start development server
npm run dev

# Portal will run on http://localhost:3000
```

### Admin Portal Setup

```bash
# Navigate to admin portal
cd admin-portal

# Install dependencies
npm install

# Start development server
npm run dev

# Portal will run on http://localhost:3001
```

---

## 🗄️ Database Setup

### Using Docker
MongoDB is automatically configured when using docker-compose.

### Manual Setup

1. **Install MongoDB**
   - [Windows](https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/)
   - [Mac](https://docs.mongodb.com/manual/tutorial/install-mongodb-on-os-x/)
   - [Linux](https://docs.mongodb.com/manual/administration/install-on-linux/)

2. **Start MongoDB**
   ```bash
   # Windows
   mongod

   # Mac (with Homebrew)
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongod
   ```

3. **Create Database**
   ```bash
   mongosh
   use school_db
   ```

### Seed Data (Optional)

To populate the database with sample data:

```bash
cd backend
npm run seed
```

---

## 🌐 Environment Variables

### Backend (.env)

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://admin:school_admin_2024@localhost:27017/school_db?authSource=admin

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=24h

# CORS
CORS_ORIGIN=http://localhost:3000,http://localhost:3001

# Email (Optional - for notifications)
EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USER=your_email_user
EMAIL_PASS=your_email_pass
EMAIL_FROM=noreply@brightminds.edu
```

### Frontend Portals

Both portals use:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=BrightMinds Primary School
```

---

## 🐳 Docker Commands Reference

```bash
# Start all services
docker-compose up

# Start in background
docker-compose up -d

# Rebuild all containers
docker-compose up --build

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend

# Stop all services
docker-compose down

# Stop and remove volumes (cleans database)
docker-compose down -v

# Restart specific service
docker-compose restart backend
```

---

## 🧪 Testing the Installation

### 1. Check Backend Health
```bash
curl http://localhost:5000/health
# Should return: {"status":"OK","message":"BrightMinds API is running!"}
```

### 2. Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@demo.com","password":"password123"}'
```

### 3. Access Portals
- Open http://localhost:3000 (should see parent login)
- Open http://localhost:3001 (should see admin login)

---

## 🔍 Troubleshooting

### Docker Issues

**Problem**: Port already in use
```bash
# Find and kill process on port
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

**Problem**: Container fails to start
```bash
# Check logs
docker-compose logs backend

# Rebuild from scratch
docker-compose down -v
docker-compose up --build
```

### MongoDB Connection Issues

**Problem**: Cannot connect to MongoDB
1. Check if MongoDB is running:
   ```bash
   docker-compose ps
   # or if running manually:
   # Windows: tasklist | findstr mongod
   # Mac/Linux: ps aux | grep mongod
   ```

2. Verify connection string in `.env`

3. Check MongoDB logs:
   ```bash
   docker-compose logs mongodb
   ```

### Frontend Build Issues

**Problem**: Module not found
```bash
# Delete node_modules and reinstall
cd parent-portal  # or admin-portal
rm -rf node_modules
rm package-lock.json
npm install
```

**Problem**: Build fails
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

---

## 📱 Development Tips

### Hot Reload
All services support hot reload in development:
- Backend: Uses `nodemon`
- Frontend: Next.js Fast Refresh

### Debugging

**Backend:**
```bash
# Enable debug logs
NODE_ENV=development npm run dev
```

**Frontend:**
- Open browser DevTools (F12)
- Check Console and Network tabs

### Database GUI Tools

Recommended tools to view/manage MongoDB:
- [MongoDB Compass](https://www.mongodb.com/products/compass) (Official)
- [Robo 3T](https://robomongo.org/)
- [Studio 3T](https://studio3t.com/)

Connection string for local MongoDB:
```
mongodb://admin:school_admin_2024@localhost:27017/school_db?authSource=admin
```

---

## 🚀 Production Deployment

### Environment Preparation

1. **Update Environment Variables**
   - Change `JWT_SECRET` to a strong random string
   - Update `MONGODB_URI` to production database
   - Set `NODE_ENV=production`
   - Update CORS origins to production URLs

2. **Database Backup**
   ```bash
   # Backup MongoDB
   mongodump --uri="mongodb://..." --out=/backup
   ```

### Docker Production

```bash
# Build production images
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d

# Scale services (if needed)
docker-compose up --scale backend=3 -d
```

### Manual Deployment

```bash
# Backend
cd backend
npm install --production
NODE_ENV=production npm start

# Frontend (Build static files)
cd parent-portal
npm run build
npm start

cd admin-portal
npm run build
npm start
```

---

## 📊 Performance Optimization

### Backend
- Enable Redis for session storage
- Implement database indexing
- Use CDN for static files
- Enable gzip compression

### Frontend
- Enable image optimization
- Implement lazy loading
- Use code splitting
- Enable caching headers

---

## 🔐 Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Update MongoDB credentials
- [ ] Enable HTTPS in production
- [ ] Configure proper CORS origins
- [ ] Implement rate limiting
- [ ] Enable MongoDB authentication
- [ ] Regular security updates
- [ ] Backup strategy in place
- [ ] Error logging configured
- [ ] Monitoring setup

---

## 📞 Need Help?

- 📧 Email: support@brightminds.edu
- 💬 Discord: [Join our server]
- 📚 Documentation: [Full docs]
- 🐛 Issues: [GitHub Issues]

---

## ✅ System Requirements

### Minimum
- CPU: 2 cores
- RAM: 4GB
- Storage: 10GB
- OS: Windows 10, macOS 10.15+, Ubuntu 20.04+

### Recommended
- CPU: 4 cores
- RAM: 8GB
- Storage: 20GB SSD
- OS: Latest version

---

**Happy coding! 🎉**
