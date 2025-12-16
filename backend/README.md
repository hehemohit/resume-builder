# Resume Builder Backend API

Backend API for the Resume Builder application built with Node.js, Express, TypeScript, and MongoDB.

## Features

- User authentication (JWT-based)
- Resume CRUD operations
- Multiple resume versions per user
- Company profile management
- Template system
- RESTful API design

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update the `.env` file with your configuration:
- MongoDB connection string
- JWT secret key
- Port number
- CORS origin

4. Make sure MongoDB is running on your system or use MongoDB Atlas

5. Run the development server:
```bash
npm run dev
```

The server will start on `http://localhost:5000` (or the port specified in your `.env` file).

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Resumes
- `GET /api/resumes` - Get all user's resumes (protected)
- `POST /api/resumes` - Create new resume (protected)
- `GET /api/resumes/:id` - Get specific resume (protected)
- `PUT /api/resumes/:id` - Update resume (protected)
- `DELETE /api/resumes/:id` - Delete resume (protected)
- `POST /api/resumes/:id/duplicate` - Duplicate resume (protected)

### Templates
- `GET /api/templates` - Get all templates
- `GET /api/templates/:id` - Get template details

### Company Profiles
- `GET /api/companies` - Get user's company profiles (protected)
- `POST /api/companies` - Create company profile (protected)
- `GET /api/companies/:id` - Get company profile (protected)
- `PUT /api/companies/:id` - Update company profile (protected)
- `DELETE /api/companies/:id` - Delete company profile (protected)

## Project Structure

```
backend/
├── src/
│   ├── config/         # Database configuration
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Custom middleware
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   ├── utils/          # Utility functions
│   └── server.ts       # Entry point
├── .env.example        # Example environment variables
├── package.json
└── tsconfig.json
```

## Development

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server

