# Resume Builder Application

A full-stack MERN application that allows students to create, manage, and customize multiple resume versions tailored for different companies.

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB connection string
npm run dev
```

### Frontend Setup
```bash
cd front
npm install
# Create .env.local with NEXT_PUBLIC_API_URL=http://localhost:5000/api
npm run dev
```

## 📚 Documentation

- **[PROJECT_PLAN.md](./PROJECT_PLAN.md)** - Complete project plan with features and architecture
- **[SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md)** - Detailed setup and configuration guide
- **[backend/README.md](./backend/README.md)** - Backend API documentation

## 🏗️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js, TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)

## ✨ Features

- ✅ User authentication (register/login)
- ✅ Multiple resume versions per user
- ✅ Company-specific resume customization
- ✅ Resume templates
- ✅ Full CRUD operations for resumes
- ✅ Company profile management
- ⏳ PDF export (coming soon)
- ⏳ Resume builder UI (coming soon)

## 📁 Project Structure

```
resumea/
├── backend/          # Express.js API server
│   ├── src/
│   │   ├── config/   # Database configuration
│   │   ├── models/   # MongoDB models
│   │   ├── routes/   # API routes
│   │   ├── controllers/ # Business logic
│   │   ├── middleware/  # Auth & error handling
│   │   └── server.ts    # Entry point
│   └── package.json
│
├── front/            # Next.js frontend
│   ├── app/          # Next.js app directory
│   ├── components/   # React components
│   └── package.json
│
└── docs/             # Documentation files
```

## 🔗 API Endpoints

- **Auth**: `/api/auth/register`, `/api/auth/login`, `/api/auth/me`
- **Resumes**: `/api/resumes` (GET, POST, PUT, DELETE)
- **Templates**: `/api/templates` (GET)
- **Companies**: `/api/companies` (GET, POST, PUT, DELETE)

See [backend/README.md](./backend/README.md) for complete API documentation.

## 🛠️ Development

Backend runs on `http://localhost:5000`
Frontend runs on `http://localhost:3000`

## 📝 License

ISC

