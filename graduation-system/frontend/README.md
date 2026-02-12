# Graduation System - Frontend

React-based frontend for the Graduation Management System.

## Features

- **Authentication**: JWT-based login system
- **Role-based Access**: Different views for Teachers and Students
- **CRUD Operations**: Full management of students, teachers, applications, theses, reviews, and defenses
- **Reports**: Multiple report types with filtering options
- **Responsive Design**: Clean, modern UI that works on all devices

## Prerequisites

- Node.js 16+ and npm
- Backend server running on http://localhost:8080

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Project Structure

```
frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   └── Layout.js       # Main layout with sidebar
│   ├── context/
│   │   └── AuthContext.js  # Authentication state management
│   ├── pages/
│   │   ├── Login.js        # Login page
│   │   ├── TeacherDashboard.js
│   │   ├── StudentDashboard.js
│   │   ├── Students.js     # Student CRUD
│   │   ├── Teachers.js     # Teacher CRUD
│   │   ├── Applications.js # Application management
│   │   ├── Theses.js       # Thesis management
│   │   ├── Reviews.js      # Review management
│   │   ├── Defenses.js     # Defense scheduling
│   │   └── Reports.js      # Report generation
│   ├── services/
│   │   └── api.js          # API service layer
│   ├── App.js              # Main app component with routing
│   ├── App.css             # Global styles
│   └── index.js            # Entry point
└── package.json            # Dependencies and scripts
```

## Default Credentials

**Teacher Account:**
- Username: `teacher1`
- Password: `password123`

**Student Account:**
- Username: `student1`
- Password: `password123`

## Available Routes

### Public Routes
- `/login` - Login page

### Protected Routes (Authenticated)
- `/dashboard` - Role-specific dashboard
- `/applications` - Thesis applications (All users)
- `/theses` - Theses management (All users)
- `/reports` - Various reports (All users)

### Teacher-Only Routes
- `/students` - Student management
- `/teachers` - Teacher management
- `/reviews` - Review management
- `/defenses` - Defense scheduling

## Features by Role

### Teacher Features
- View comprehensive dashboard with statistics
- Manage students and teachers (CRUD)
- Create and approve/reject thesis applications
- Review submitted theses
- Create reviews for theses
- Schedule defense sessions
- Set grades for theses
- Generate various reports

### Student Features
- View personal dashboard
- View application status
- View approved thesis topics
- Upload thesis (when application is approved)
- View thesis grade
- Generate reports

## API Integration

The frontend communicates with the backend REST API using Axios. All API calls are centralized in `src/services/api.js`.

### Authentication
- JWT tokens are stored in localStorage
- Token is automatically included in all authenticated requests
- Expired tokens redirect to login

### API Endpoints Used
- `/api/auth/login` - Authentication
- `/api/students/*` - Student operations
- `/api/teachers/*` - Teacher operations
- `/api/applications/*` - Application operations
- `/api/theses/*` - Thesis operations
- `/api/reviews/*` - Review operations
- `/api/defenses/*` - Defense operations
- `/api/reports/*` - Report generation

## Styling

The application uses custom CSS with:
- Modern, clean design
- Responsive layout
- Color-coded status badges
- Modal dialogs for forms
- Sidebar navigation
- Professional tables

## Development

### Hot Reload
The development server supports hot module replacement - changes are reflected immediately without full page reload.

### Debugging
- React Developer Tools extension recommended
- Console logs for API errors
- Network tab for API debugging

## Troubleshooting

### Backend Connection Issues
- Ensure backend is running on port 8080
- Check CORS configuration in backend
- Verify API_URL in `src/services/api.js`

### Login Issues
- Clear localStorage: `localStorage.clear()`
- Check network tab for authentication errors
- Verify credentials with backend

### Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Educational Project - NBU CSCB869
