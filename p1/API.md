# API Documentation - BrightMinds School Management System

Base URL: `http://localhost:5000/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### POST /auth/register
Register a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "role": "student|parent|teacher|admin|owner",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123",
    "email": "user@example.com",
    "role": "student",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

### POST /auth/login
Login to get access token.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123",
    "email": "user@example.com",
    "role": "student",
    "firstName": "John",
    "lastName": "Doe",
    "avatar": "/uploads/avatar.jpg"
  }
}
```

### GET /auth/me
Get current authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "123",
    "email": "user@example.com",
    "role": "student",
    "firstName": "John",
    "lastName": "Doe",
    "studentProfile": { ... }
  }
}
```

---

## Students

### GET /students
Get all students (Admin/Teacher only).

**Query Parameters:**
- `class` - Filter by class ID
- `status` - Filter by status (active, graduated, transferred, withdrawn)

**Response:**
```json
{
  "success": true,
  "count": 50,
  "data": [
    {
      "_id": "123",
      "studentId": "STU001",
      "admissionNumber": "ADM2024001",
      "user": {
        "firstName": "John",
        "lastName": "Doe",
        "email": "john@example.com"
      },
      "class": {
        "name": "Grade 1-A",
        "grade": "Grade 1"
      },
      "dateOfBirth": "2018-05-15",
      "gender": "male",
      "status": "active"
    }
  ]
}
```

### GET /students/:id
Get single student details.

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "123",
    "studentId": "STU001",
    "user": { ... },
    "class": { ... },
    "parent": { ... },
    "dateOfBirth": "2018-05-15",
    "medicalInfo": {
      "allergies": ["Peanuts"],
      "conditions": []
    },
    "achievements": [
      {
        "title": "Best Student",
        "category": "academic",
        "date": "2024-01-15"
      }
    ]
  }
}
```

---

## Attendance

### POST /attendance
Mark attendance for students (Teacher/Admin only).

**Request:**
```json
{
  "classId": "class123",
  "date": "2024-02-08",
  "students": [
    {
      "studentId": "student123",
      "status": "present|absent|late|excused",
      "checkInTime": "08:00",
      "remarks": "Optional note"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": [ ... ]
}
```

### GET /attendance/student/:studentId
Get attendance history for a student.

**Query Parameters:**
- `startDate` - Start date (YYYY-MM-DD)
- `endDate` - End date (YYYY-MM-DD)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "date": "2024-02-08",
      "status": "present",
      "checkInTime": "08:00",
      "markedBy": {
        "firstName": "Teacher",
        "lastName": "Name"
      }
    }
  ],
  "stats": {
    "total": 100,
    "present": 95,
    "absent": 3,
    "late": 2,
    "excused": 0
  }
}
```

---

## Grades

### GET /grades/student/:studentId
Get grades for a student.

**Query Parameters:**
- `term` - Filter by term (First Term, Second Term, Third Term)
- `academicYear` - Filter by year (e.g., "2023-2024")
- `subject` - Filter by subject name

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "grade123",
      "subject": "Mathematics",
      "term": "First Term",
      "academicYear": "2023-2024",
      "continuousAssessment": 35,
      "exam": 58,
      "total": 93,
      "grade": "A+",
      "teacherComment": "Excellent work!",
      "assessments": [
        {
          "type": "quiz",
          "title": "Quiz 1",
          "score": 18,
          "maxScore": 20,
          "date": "2024-01-15"
        }
      ]
    }
  ]
}
```

### POST /grades
Add new grade entry (Teacher/Admin only).

**Request:**
```json
{
  "student": "student123",
  "class": "class123",
  "subject": "Mathematics",
  "term": "First Term",
  "academicYear": "2023-2024",
  "continuousAssessment": 35,
  "exam": 58,
  "total": 93,
  "teacherComment": "Excellent work!"
}
```

---

## Assignments

### GET /assignments
Get assignments.

**Query Parameters:**
- `classId` - Filter by class
- `subject` - Filter by subject

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "assignment123",
      "title": "Math Homework Chapter 5",
      "description": "Complete exercises 1-10",
      "subject": "Mathematics",
      "class": {
        "name": "Grade 1-A",
        "grade": "Grade 1"
      },
      "dueDate": "2024-02-15",
      "maxScore": 100,
      "attachments": [
        {
          "filename": "worksheet.pdf",
          "url": "/uploads/worksheet.pdf"
        }
      ]
    }
  ]
}
```

### POST /assignments
Create new assignment (Teacher/Admin only).

**Request (multipart/form-data):**
```
title: "Math Homework"
description: "Complete exercises"
subject: "Mathematics"
class: "class123"
dueDate: "2024-02-15"
maxScore: 100
attachments: [files]
```

### POST /assignments/:id/submit
Submit assignment (Student only).

**Request (multipart/form-data):**
```
content: "My answers..."
files: [submission files]
```

---

## Announcements

### GET /announcements
Get announcements.

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "announcement123",
      "title": "School Holiday Notice",
      "content": "School will be closed next week...",
      "type": "holiday",
      "priority": "high",
      "targetAudience": ["all"],
      "author": {
        "firstName": "Principal",
        "lastName": "Name",
        "role": "admin"
      },
      "publishDate": "2024-02-01"
    }
  ]
}
```

### POST /announcements
Create announcement (Admin/Teacher/Owner only).

**Request:**
```json
{
  "title": "Important Notice",
  "content": "Full announcement text...",
  "type": "general|urgent|academic|event|holiday",
  "priority": "low|medium|high",
  "targetAudience": ["all"],
  "publishDate": "2024-02-08",
  "expiryDate": "2024-02-15"
}
```

---

## Events

### GET /events
Get events.

**Query Parameters:**
- `type` - Filter by type (sports, cultural, academic, holiday, meeting, exam)
- `startDate` - Filter from date
- `endDate` - Filter to date

**Response:**
```json
{
  "success": true,
  "count": 8,
  "data": [
    {
      "_id": "event123",
      "title": "Sports Day",
      "description": "Annual sports competition",
      "type": "sports",
      "startDate": "2024-03-15",
      "endDate": "2024-03-15",
      "startTime": "09:00",
      "endTime": "15:00",
      "location": "School Playground",
      "color": "#3B82F6",
      "participants": ["all"]
    }
  ]
}
```

### POST /events
Create event (Admin/Teacher/Owner only).

**Request:**
```json
{
  "title": "Sports Day",
  "description": "Annual sports competition",
  "type": "sports",
  "startDate": "2024-03-15",
  "startTime": "09:00",
  "endTime": "15:00",
  "location": "School Playground",
  "participants": ["all"],
  "color": "#3B82F6"
}
```

---

## Fees

### GET /fees/student/:studentId
Get fee records for a student.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "fee123",
      "academicYear": "2023-2024",
      "term": "First Term",
      "totalAmount": 50000,
      "amountPaid": 30000,
      "balance": 20000,
      "status": "partial",
      "dueDate": "2024-03-01",
      "feeStructure": [
        {
          "category": "Tuition",
          "amount": 30000
        },
        {
          "category": "Books",
          "amount": 10000
        }
      ],
      "payments": [
        {
          "amount": 30000,
          "paymentMethod": "bank-transfer",
          "paymentDate": "2024-01-15",
          "transactionId": "TXN123"
        }
      ]
    }
  ],
  "summary": {
    "totalDue": 150000,
    "totalPaid": 100000,
    "totalBalance": 50000
  }
}
```

### POST /fees/:id/payment
Record a payment (Admin/Owner only).

**Request:**
```json
{
  "amount": 20000,
  "paymentMethod": "cash|bank-transfer|card|cheque|online",
  "transactionId": "TXN456"
}
```

---

## Dashboard

### GET /dashboard/stats
Get dashboard statistics.

**Response:**
```json
{
  "success": true,
  "data": {
    "stats": {
      "students": 250,
      "teachers": 25,
      "todayAttendance": 230,
      "upcomingEvents": 5
    },
    "recentAnnouncements": [ ... ],
    "upcomingEvents": [ ... ]
  }
}
```

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

API endpoints are rate-limited to 100 requests per 15 minutes per IP address.

Rate limit headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1644329400
```

---

## File Uploads

File upload endpoints accept `multipart/form-data`.

**Restrictions:**
- Max file size: 5MB
- Allowed types: Images (jpg, png, gif), Documents (pdf, doc, docx, xls, xlsx, ppt, pptx)

**Upload Response:**
```json
{
  "success": true,
  "data": {
    "filename": "document.pdf",
    "url": "/uploads/document-1234567890.pdf",
    "type": "application/pdf"
  }
}
```

---

**API Version:** 1.0  
**Last Updated:** February 2024
