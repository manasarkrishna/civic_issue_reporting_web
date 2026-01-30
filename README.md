# Issue Tracker Web Application

A full-stack web application for creating, viewing, updating, and managing issue tickets. Built with React.js frontend, Node.js backend, and SQLite database.

## 🚀 Features

### Core Functionality
- **Issue Management**: Create, view, update, and manage issue tickets
- **Status Tracking**: Track issues with statuses (Open, In Progress, Closed)
- **Filtering**: Filter issues by status
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Immediate UI updates after CRUD operations

### Technical Features
- **RESTful API**: Clean REST API design with proper HTTP status codes
- **Input Validation**: Comprehensive validation on both frontend and backend
- **Error Handling**: User-friendly error messages and loading indicators
- **Database Persistence**: SQLite database with proper schema design
- **Modern UI**: Clean, responsive interface using Tailwind CSS

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework

### Database Schema
```sql
CREATE TABLE issues (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 📋 API Endpoints

### Issues API
- `GET /api/issues` - Get all issues (optional: `?status=open|in_progress|closed`)
- `GET /api/issues/:id` - Get single issue by ID
- `POST /api/issues` - Create new issue
- `PUT /api/issues/:id` - Update issue

### Validation Rules
- **Title**: Required, max 200 characters, non-empty string
- **Description**: Optional, max 2000 characters
- **Status**: Must be one of: 'open', 'in_progress', 'closed'

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd issue-tracker
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start the Backend Server**
   ```bash
   cd ../backend
   npm start
   ```
   The backend will start on `http://localhost:5000`

5. **Start the Frontend Development Server**
   ```bash
   cd ../frontend
   npm start
   ```
   The frontend will start on `http://localhost:3000`

## 📁 Project Structure

```
issue-tracker/
├── backend/
│   ├── node_modules/
│   ├── database.js          # SQLite database setup
│   ├── server.js            # Express server and API routes
│   ├── package.json
│   └── issues.db           # SQLite database file (created automatically)
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── IssueList.js      # Issue list view with filtering
│   │   │   ├── IssueDetail.js    # Issue detail/edit view
│   │   │   └── CreateIssue.js    # Create issue form
│   │   ├── api.js           # API integration layer
│   │   ├── App.js           # Main app with routing
│   │   └── App.css          # Tailwind CSS and custom styles
│   ├── package.json
│   ├── tailwind.config.js   # Tailwind configuration
│   └── postcss.config.js    # PostCSS configuration
└── README.md
```

## 🎯 Usage Guide

### Creating Issues
1. Click "Create New Issue" button
2. Fill in the required title field
3. Add optional description
4. Select initial status (defaults to "Open")
5. Click "Create Issue"

### Viewing Issues
- **List View**: See all issues with status badges and creation dates
- **Detail View**: Click any issue to see full details and description
- **Filtering**: Use the status dropdown to filter issues

### Editing Issues
1. Navigate to issue detail page
2. Click "Edit Issue" button
3. Modify title, description, or status
4. Click "Update Issue" to save changes

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Start server in development mode
```

### Frontend Development
```bash
cd frontend
npm start    # Start development server with hot reload
```

### Database Management
The SQLite database (`issues.db`) is created automatically when the backend starts. No additional setup required.

## 🧪 Testing

### API Testing
You can test the API endpoints using tools like Postman or curl:

```bash
# Get all issues
curl http://localhost:5000/api/issues

# Create new issue
curl -X POST http://localhost:5000/api/issues \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Issue","description":"Test description","status":"open"}'

# Get specific issue
curl http://localhost:5000/api/issues/1

# Update issue
curl -X PUT http://localhost:5000/api/issues/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"in_progress"}'
```

## 🚀 Deployment

### Backend Deployment
1. Set environment variables (PORT, etc.)
2. Install dependencies: `npm install --production`
3. Start server: `npm start`

### Frontend Deployment
1. Build for production: `npm run build`
2. Deploy the `build` folder to your hosting service

### Environment Variables
- `PORT`: Backend server port (default: 5000)
- `NODE_ENV`: Set to 'production' for production deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and commit them
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 Design Notes

### Architecture Decisions
- **SQLite**: Chosen for simplicity and zero-configuration setup
- **REST API**: Clean, stateless design following REST principles
- **Component-based Frontend**: Modular React components for maintainability
- **Tailwind CSS**: Utility-first approach for rapid UI development

### Validation Strategy
- **Backend Validation**: Primary validation layer for data integrity
- **Frontend Validation**: Enhanced UX with immediate feedback
- **Input Sanitization**: Protection against XSS and injection attacks

### Error Handling
- **HTTP Status Codes**: Proper status codes for different error scenarios
- **User Messages**: Clear, actionable error messages
- **Logging**: Server-side error logging for debugging

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Backend won't start**
   - Check if port 5000 is available
   - Verify all dependencies are installed
   - Check database permissions

2. **Frontend can't connect to backend**
   - Ensure backend is running on localhost:5000
   - Check for CORS issues
   - Verify API base URL in `src/api.js`

3. **Database errors**
   - Delete `issues.db` and restart backend to recreate
   - Check file permissions
   - Verify SQLite3 installation

### Getting Help
- Check the browser console for frontend errors
- Check the terminal for backend error messages
- Verify all dependencies are properly installed
- Ensure both frontend and backend are running simultaneously