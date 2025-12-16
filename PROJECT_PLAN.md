# Resume Builder Application - Project Plan

## Overview
A MERN stack application that allows students to create, manage, and customize multiple resumes tailored for different companies.

## Tech Stack
- **Frontend**: Next.js 16 (React 19), TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js, TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **File Export**: PDF generation library

---

## Core Features & Functionality

### 1. User Authentication & Management
- [x] User registration (email, password, name)
- [x] User login/logout
- [x] JWT-based session management
- [x] Password hashing with bcrypt
- [x] Protected routes middleware

### 2. Resume Management
- [x] Create multiple resume versions
- [x] Save resume drafts
- [x] Duplicate/clone existing resumes
- [x] Delete resumes
- [x] Resume versioning/history
- [x] Quick switch between resumes

### 3. Resume Builder Features
- [x] **Personal Information**
  - Name, contact details, address
  - Profile photo upload
  - Social media links (LinkedIn, GitHub, etc.)
  
- [x] **Sections Management**
  - Education (multiple entries)
  - Work Experience (multiple entries)
  - Skills (categorized: technical, soft skills)
  - Projects (with links, descriptions)
  - Certifications
  - Awards & Achievements
  - Languages
  - Custom sections (user-defined)
  
- [x] **Content Customization**
  - Reorder sections (drag & drop)
  - Show/hide sections per resume
  - Edit content inline
  - Rich text formatting
  - Bullet points management

### 4. Company-Specific Customization
- [x] Create company profiles
- [x] Save company-specific resume versions
- [x] Tag resumes with company names
- [x] ATS (Applicant Tracking System) optimization tips
- [x] Keyword highlighting based on job description
- [x] Quick template switching per company

### 5. Resume Templates
- [x] Multiple pre-designed templates
- [x] Template preview
- [x] Switch templates without losing data
- [x] Custom color schemes
- [x] Font selection

### 6. Export & Sharing
- [x] Export to PDF
- [x] Export to DOCX
- [x] Shareable link (optional, future)
- [x] Print-friendly format

### 7. Additional Features
- [x] Resume analytics (views, downloads)
- [x] Auto-save functionality
- [x] Resume validation (completeness checker)
- [x] Tips & suggestions based on content
- [x] Import from existing PDF (future enhancement)

---

## Project Structure

```
resumea/
├── backend/                 # Express.js Backend
│   ├── src/
│   │   ├── config/         # Database, JWT config
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Business logic
│   │   ├── middleware/     # Auth, validation, error handling
│   │   ├── utils/          # Helpers, PDF generation
│   │   └── server.ts       # Entry point
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── front/                  # Next.js Frontend (existing)
│   ├── app/
│   │   ├── (auth)/        # Auth pages
│   │   ├── dashboard/     # Main dashboard
│   │   ├── resume/        # Resume builder
│   │   ├── templates/     # Template selection
│   │   └── api/           # API routes (if needed)
│   ├── components/
│   │   ├── resume/        # Resume builder components
│   │   ├── templates/     # Template components
│   │   └── common/        # Shared components
│   ├── lib/               # API clients, utilities
│   ├── types/             # TypeScript types
│   └── .env.example
│
└── PROJECT_PLAN.md
```

---

## Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Resume Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  title: String,
  companyTag: String (optional),
  templateId: String,
  personalInfo: {
    fullName: String,
    email: String,
    phone: String,
    address: String,
    linkedin: String,
    github: String,
    website: String,
    photo: String (URL)
  },
  sections: {
    education: [EducationEntry],
    experience: [ExperienceEntry],
    skills: [SkillEntry],
    projects: [ProjectEntry],
    certifications: [CertEntry],
    awards: [AwardEntry],
    languages: [LanguageEntry],
    custom: [CustomSection]
  },
  sectionOrder: [String], // Order of sections
  settings: {
    colors: Object,
    fonts: Object,
    spacing: Object
  },
  isDraft: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Template Model
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  previewImage: String,
  category: String,
  isPremium: Boolean,
  config: Object // Template-specific settings
}
```

### CompanyProfile Model (Optional)
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  companyName: String,
  jobTitle: String,
  jobDescription: String,
  keywords: [String],
  resumeId: ObjectId (ref: Resume),
  notes: String,
  createdAt: Date
}
```

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Resumes
- `GET /api/resumes` - Get all user's resumes
- `POST /api/resumes` - Create new resume
- `GET /api/resumes/:id` - Get specific resume
- `PUT /api/resumes/:id` - Update resume
- `DELETE /api/resumes/:id` - Delete resume
- `POST /api/resumes/:id/duplicate` - Duplicate resume
- `POST /api/resumes/:id/export/pdf` - Export to PDF
- `POST /api/resumes/:id/export/docx` - Export to DOCX

### Templates
- `GET /api/templates` - Get all templates
- `GET /api/templates/:id` - Get template details

### Company Profiles
- `GET /api/companies` - Get user's company profiles
- `POST /api/companies` - Create company profile
- `PUT /api/companies/:id` - Update company profile
- `DELETE /api/companies/:id` - Delete company profile

---

## Implementation Phases

### Phase 1: Backend Setup ✅
- [x] Initialize Express server
- [x] Set up MongoDB connection
- [x] Create database models
- [x] Implement authentication
- [x] Create API routes
- [x] Add middleware
- [x] Error handling

### Phase 2: Frontend Foundation
- [ ] Set up API client
- [ ] Create authentication pages
- [ ] Build dashboard layout
- [ ] Implement routing

### Phase 3: Resume Builder
- [ ] Create resume builder UI
- [ ] Implement section management
- [ ] Add drag & drop functionality
- [ ] Real-time preview
- [ ] Auto-save feature

### Phase 4: Templates & Export
- [ ] Template selection UI
- [ ] Template switching
- [ ] PDF export functionality
- [ ] DOCX export functionality

### Phase 5: Company Features
- [ ] Company profile management
- [ ] Resume tagging
- [ ] Quick switch between company resumes

### Phase 6: Polish & Optimization
- [ ] Error handling & validation
- [ ] Loading states
- [ ] Responsive design
- [ ] Performance optimization
- [ ] Testing

---

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/resumea
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## Next Steps
1. ✅ Create backend structure
2. ✅ Set up database models
3. ✅ Implement authentication
4. ✅ Create API endpoints
5. Build frontend components
6. Integrate API calls
7. Add PDF export
8. Testing & deployment

