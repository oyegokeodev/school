# 🎓 BrightMinds Primary School Management System

<div align="center">

![BrightMinds Logo](https://img.shields.io/badge/BrightMinds-School%20Management-purple?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14.1-black?style=for-the-badge&logo=next.js)
![Express](https://img.shields.io/badge/Express-4.18-green?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green?style=for-the-badge&logo=mongodb)
![Docker](https://img.shields.io/badge/Docker-Ready-blue?style=for-the-badge&logo=docker)

**A comprehensive, creative, and engaging school management system designed specifically for primary schools**

[Features](#-features) • [Quick Start](#-quick-start) • [Tech Stack](#-tech-stack) • [Documentation](#-documentation)

</div>

---

## ✨ Features

### 🎨 **Parent/Student Portal** (Colorful & Engaging)
- **Interactive Dashboard** with playful animations and bright colors
- **Real-time Progress Tracking** with fun achievement badges
- **Assignment Submission** with drag-and-drop file uploads
- **Attendance Monitoring** with visual calendars
- **Grade Reports** with colorful charts and graphs
- **Event Calendar** with emoji indicators
- **Announcements** with priority badges
- **Fee Management** with payment history

### 💼 **Admin/Teacher Portal** (Professional & Efficient)
- **Comprehensive Dashboard** with analytics and insights
- **Student Management** - enrollment, profiles, and tracking
- **Teacher Management** - assignments, schedules, and performance
- **Class Management** - subjects, schedules, and capacity
- **Attendance System** - bulk marking and reports
- **Grade Entry** - continuous assessment and exam scores
- **Assignment Creation** - multimedia support and auto-grading
- **Announcements & Events** - targeted communication
- **Fee Management** - invoicing, payments, and tracking
- **Reports & Analytics** - performance insights and trends

### 🚀 **Technical Highlights**
- **Fully Containerized** with Docker
- **RESTful API** with JWT authentication
- **Role-based Access Control** (Admin, Teacher, Parent, Student, Owner)
- **Responsive Design** - mobile-first approach
- **Real-time Updates** with optimistic UI updates
- **File Upload Support** for assignments and documents
- **Email Notifications** (configurable)
- **Secure Password Hashing** with bcrypt
- **Rate Limiting** and security best practices

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Docker Compose                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Parent     │  │    Admin     │  │   Backend    │      │
│  │   Portal     │  │   Portal     │  │   (Express)  │      │
│  │  (Next.js)   │  │  (Next.js)   │  │   + API      │      │
│  │  Port: 3000  │  │  Port: 3001  │  │  Port: 5000  │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                            │                                 │
│                     ┌──────▼───────┐                         │
│                     │   MongoDB    │                         │
│                     │  Port: 27017 │                         │
│                     └──────────────┘                         │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Lucide Icons** - Beautiful icons
- **Recharts** - Data visualization
- **Zustand** - State management
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads
- **Helmet** - Security headers
- **Morgan** - Request logging

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

---

## 🚀 Quick Start

### Prerequisites
- Docker Desktop installed
- Node.js 20+ (for local development)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd p1
   ```

2. **Environment Setup**
   
   Copy environment files:
   ```bash
   cp backend/.env.example backend/.env
   ```

3. **Start with Docker** (Recommended)
   ```bash
   docker-compose up --build
   ```

   This will start all services:
   - Parent/Student Portal: http://localhost:3000
   - Admin Portal: http://localhost:3001
   - Backend API: http://localhost:5000
   - MongoDB: localhost:27017

4. **Access the Applications**

   **Parent/Student Portal** (http://localhost:3000)
   - Email: `student@demo.com`
   - Password: `password123`

   **Admin Portal** (http://localhost:3001)
   - Email: `admin@demo.com`
   - Password: `password123`

---

## 📁 Project Structure

```
p1/
├── backend/                    # Express API
│   ├── models/                # Mongoose models
│   ├── routes/                # API routes
│   ├── middleware/            # Auth, upload, etc.
│   ├── uploads/               # File storage
│   ├── server.js              # Entry point
│   ├── Dockerfile
│   └── package.json
│
├── parent-portal/             # Student/Parent Next.js App
│   ├── app/                   # App router pages
│   │   ├── dashboard/
│   │   ├── grades/
│   │   ├── assignments/
│   │   └── ...
│   ├── components/            # Reusable components
│   ├── Dockerfile
│   └── package.json
│
├── admin-portal/              # Admin/Teacher Next.js App
│   ├── app/                   # App router pages
│   │   ├── dashboard/
│   │   ├── students/
│   │   ├── teachers/
│   │   └── ...
│   ├── components/            # Reusable components
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml         # Multi-container setup
└── README.md                  # This file
```

---

## 💻 Local Development

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Parent Portal
```bash
cd parent-portal
npm install
npm run dev
```

### Admin Portal
```bash
cd admin-portal
npm install
npm run dev
```

---

## 🎯 Key Features Breakdown

### 🎨 Creative Design Elements (Parent Portal)
- **Playful Color Scheme**: Purple, pink, orange gradients
- **Animated Components**: Bounce, wiggle, and float animations
- **Fun Typography**: Comic Neue and Quicksand fonts
- **Emoji Integration**: Visual indicators for better engagement
- **Achievement Badges**: Gamification elements
- **Custom Scrollbars**: Colorful and playful
- **Gradient Cards**: Glass-morphism effects

### 💼 Professional Design (Admin Portal)
- **Clean Interface**: Modern and minimalistic
- **Data Tables**: Sortable and filterable
- **Charts & Analytics**: Visual data representation
- **Quick Actions**: One-click common tasks
- **Role-based UI**: Different views for different roles
- **Responsive Tables**: Mobile-optimized data display

---

## 🔒 Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Rate limiting on API endpoints
- ✅ MongoDB sanitization
- ✅ Helmet security headers
- ✅ CORS configuration
- ✅ Role-based access control
- ✅ Input validation
- ✅ File upload restrictions

---

## 📊 Database Models

### Core Models
- **User** - Base authentication and profile
- **Student** - Student-specific data
- **Parent** - Parent/guardian information
- **Teacher** - Teacher profiles
- **Class** - Class/grade information
- **Attendance** - Daily attendance records
- **Grade** - Academic performance
- **Assignment** - Homework and tasks
- **Announcement** - School communications
- **Event** - School calendar events
- **Fee** - Financial management

---

## 🎓 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Students
- `GET /api/students` - List all students
- `GET /api/students/:id` - Get student details

### Attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance/student/:id` - Get student attendance

### Grades
- `GET /api/grades/student/:id` - Get student grades
- `POST /api/grades` - Add new grade

### Assignments
- `GET /api/assignments` - List assignments
- `POST /api/assignments` - Create assignment
- `POST /api/assignments/:id/submit` - Submit assignment

### And many more...

---

## 🌟 Primary School Focused Features

### Age-Appropriate Design
- Large, readable fonts
- Bright, engaging colors
- Simple navigation
- Visual feedback
- Emoji and icon usage
- Gamification elements

### Educational Support
- Progress tracking
- Achievement system
- Parent involvement tools
- Teacher communication
- Homework management
- Event participation

### Administrative Efficiency
- Bulk attendance marking
- Quick grade entry
- Parent notifications
- Fee tracking
- Report generation
- Class management

---

## 🔧 Configuration

### Environment Variables (Backend)

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://admin:password@localhost:27017/school_db?authSource=admin
JWT_SECRET=your-secret-key
JWT_EXPIRE=24h
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

### Frontend Configuration

Both portals use `NEXT_PUBLIC_API_URL` to connect to the backend.

---

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up

# Start in detached mode
docker-compose up -d

# Rebuild containers
docker-compose up --build

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Stop and remove volumes
docker-compose down -v
```

---

## 📱 Responsive Design

All interfaces are fully responsive:
- **Mobile**: Optimized for phones (320px+)
- **Tablet**: Enhanced for tablets (768px+)
- **Desktop**: Full features (1024px+)

---

## 🎨 Design Philosophy

### Parent/Student Portal
**Theme**: "Learning is Fun!"
- Bright, cheerful colors
- Playful animations
- Kid-friendly interface
- Encouraging messages
- Achievement focus

### Admin Portal
**Theme**: "Professional & Efficient"
- Clean, modern design
- Data-driven interface
- Quick access to tools
- Comprehensive views
- Actionable insights

---

## 🚧 Future Enhancements

- [ ] Real-time chat between parents and teachers
- [ ] Mobile apps (React Native)
- [ ] AI-powered grade predictions
- [ ] Virtual classroom integration
- [ ] Library management
- [ ] Transport management
- [ ] Canteen management
- [ ] SMS notifications
- [ ] Report card generation (PDF)
- [ ] Multi-language support
- [ ] Dark mode
- [ ] PWA support

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Support

For support, email support@brightminds.edu or join our Slack channel.

---

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Fonts from [Google Fonts](https://fonts.google.com/)
- Inspiration from modern education platforms

---

<div align="center">

**Made with ❤️ for Primary Education**

BrightMinds © 2024

[⬆ Back to Top](#-brightminds-primary-school-management-system)

</div>
