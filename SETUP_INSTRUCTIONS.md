# Resume Builder Application - Setup Instructions

## Project Overview

This is a MERN stack application for building and managing multiple resume versions. Students can create different resumes tailored for different companies.

## Project Structure

```
resumea/
├── backend/          # Express.js + TypeScript + MongoDB
├── front/            # Next.js + TypeScript + Tailwind CSS
└── PROJECT_PLAN.md   # Detailed project plan
```

---

## Backend Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Steps

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
```bash
# Copy the example file
cp .env.example .env
```

4. **Configure environment variables:**
Edit `.env` file and update:
- `MONGODB_URI` - Your MongoDB connection string
  - Local: `mongodb://localhost:27017/resumea`
  - Atlas: `mongodb+srv://username:password@cluster.mongodb.net/resumea`
- `JWT_SECRET` - A random secret key for JWT tokens
- `PORT` - Backend server port (default: 5000)
- `CORS_ORIGIN` - Frontend URL (default: http://localhost:3000)

5. **Start MongoDB:**
   - If using local MongoDB, make sure it's running
   - If using MongoDB Atlas, ensure your connection string is correct

6. **Seed initial templates (optional):**
```bash
npm run seed:templates
```

7. **Start the development server:**
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

---

## Frontend Setup

### Steps

1. **Navigate to front directory:**
```bash
cd front
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
Create `.env.local` file with:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NODE_ENV=development
```

4. **Start the development server:**
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

---

## Testing the Backend

### 1. Health Check
```bash
curl http://localhost:5000/api/health
```

### 2. Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 3. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

Save the token from the response for authenticated requests.

### 4. Get User Info (Protected Route)
```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Resumes
- `GET /api/resumes` - Get all resumes (protected)
- `POST /api/resumes` - Create resume (protected)
- `GET /api/resumes/:id` - Get resume (protected)
- `PUT /api/resumes/:id` - Update resume (protected)
- `DELETE /api/resumes/:id` - Delete resume (protected)
- `POST /api/resumes/:id/duplicate` - Duplicate resume (protected)

### Templates
- `GET /api/templates` - Get all templates
- `GET /api/templates/:id` - Get template details

### Company Profiles
- `GET /api/companies` - Get company profiles (protected)
- `POST /api/companies` - Create company profile (protected)
- `GET /api/companies/:id` - Get company profile (protected)
- `PUT /api/companies/:id` - Update company profile (protected)
- `DELETE /api/companies/:id` - Delete company profile (protected)

---

## Next Steps

1. ✅ Backend is complete and ready
2. ⏳ Frontend integration (API client, authentication pages, dashboard)
3. ⏳ Resume builder UI components
4. ⏳ Template selection and preview
5. ⏳ PDF export functionality

---

## Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Ensure MongoDB is running (if local)
- Check connection string in `.env`
- Verify network access (if using Atlas)

**Port Already in Use:**
- Change `PORT` in `.env` file
- Or stop the process using port 5000

**JWT Errors:**
- Ensure `JWT_SECRET` is set in `.env`
- Use a strong, random secret key

### Frontend Issues

**API Connection Error:**
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`
- Ensure backend server is running
- Check CORS settings in backend

---

## Development Tips

1. **Backend runs on:** `http://localhost:5000`
2. **Frontend runs on:** `http://localhost:3000`
3. **API base URL:** `http://localhost:5000/api`
4. Use Postman or similar tool to test API endpoints
5. Check browser console and terminal for errors
6. Backend uses TypeScript with hot reload (`ts-node-dev`)
7. Frontend uses Next.js with hot reload

---

## Production Deployment

### Backend
1. Build: `npm run build`
2. Start: `npm start`
3. Set `NODE_ENV=production` in `.env`
4. Use a strong `JWT_SECRET`
5. Configure proper CORS origin

### Frontend
1. Build: `npm run build`
2. Start: `npm start`
3. Update `NEXT_PUBLIC_API_URL` to production API URL

---

For detailed project plan and features, see `PROJECT_PLAN.md`

