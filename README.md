# Scalable Web App with Authentication & Dashboard

A full-stack web application built with React.js frontend and Node.js/Express backend, featuring JWT-based authentication, user profiles, and task management with CRUD operations.

## Features

### Frontend
- ✅ React.js with React Router for navigation
- ✅ Responsive design using TailwindCSS
- ✅ Form validation (client-side)
- ✅ Protected routes (authentication required)
- ✅ User registration and login
- ✅ Dashboard with user profile display
- ✅ Task management (Create, Read, Update, Delete)
- ✅ Search and filter functionality for tasks
- ✅ Modern, clean UI/UX

### Backend
- ✅ Node.js/Express RESTful API
- ✅ MongoDB database with Mongoose ODM
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Server-side validation using express-validator
- ✅ Protected routes with authentication middleware
- ✅ User profile management
- ✅ Task CRUD operations
- ✅ Search and filter capabilities

## Project Structure

```
Internship_assignment-3/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── profile.js
│   │   └── tasks.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── PrivateRoute.js
│   │   │   ├── TaskCard.js
│   │   │   └── TaskModal.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── tailwind.config.js
├── API_DOCUMENTATION.md
├── postman_collection.json
├── SCALING_NOTES.md
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Installation & Setup

### Quick Setup (Recommended)

1. Install all dependencies (backend + frontend):
```bash
npm run install:all
```

2. Create a `.env` file in the backend directory:
```bash
cd backend
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scalable-web-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
JWT_EXPIRE=7d
NODE_ENV=development
EOF
cd ..
```

3. Make sure MongoDB is running on your system, or update `MONGODB_URI` to point to your MongoDB Atlas cluster.

4. Start both backend and frontend (from root directory):
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend on `http://localhost:3000`

### Individual Setup

#### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scalable-web-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
JWT_EXPIRE=7d
NODE_ENV=development
EOF
```

4. Make sure MongoDB is running on your system, or update `MONGODB_URI` to point to your MongoDB Atlas cluster.

5. Start the backend server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

#### Frontend Setup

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

The frontend will run on `http://localhost:3000` and automatically open in your browser.

### Root-Level Scripts

From the root directory, you can use these convenient scripts:

- `npm run install:all` - Install dependencies for both backend and frontend
- `npm run dev` - Start both backend and frontend concurrently
- `npm run dev:backend` - Start only the backend
- `npm run dev:frontend` - Start only the frontend
- `npm run build:frontend` - Build the frontend for production

## Usage

### 1. Register a New User
- Navigate to `/register` or click "create a new account" from the login page
- Fill in your name, email, and password
- Click "Register"

### 2. Login
- Navigate to `/login`
- Enter your email and password
- Click "Sign in"

### 3. Dashboard
- After logging in, you'll be redirected to the dashboard
- View your profile information
- Create, edit, and delete tasks
- Use search and filters to find specific tasks

### 4. Task Management
- Click "+ Create Task" to add a new task
- Click "Edit" on any task card to modify it
- Click "Delete" to remove a task
- Use the search bar to search tasks by title or description
- Filter tasks by status (pending, in-progress, completed) or priority (low, medium, high)

### 5. Profile Management
- Click on your name in the header to edit your profile
- Update your name and/or email
- Click "Save" to update

## API Endpoints

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API documentation.

### Quick Reference:
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile
- `GET /api/tasks` - Get all tasks (with optional filters)
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Postman Collection

Import the `postman_collection.json` file into Postman to test the API endpoints. The collection includes:
- Pre-configured requests for all endpoints
- Automatic token management (saves token after login/register)
- Example request bodies

## Security Features

- ✅ Password hashing with bcrypt (salt rounds: 10)
- ✅ JWT token-based authentication
- ✅ Protected API routes with authentication middleware
- ✅ Server-side input validation
- ✅ Client-side form validation
- ✅ CORS enabled for frontend-backend communication
- ✅ Password excluded from user responses

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- cors
- dotenv

### Frontend
- React.js
- React Router DOM
- Axios
- TailwindCSS
- React Context API

## Scaling Considerations

See [SCALING_NOTES.md](./SCALING_NOTES.md) for detailed information on:
- Database optimization strategies
- API performance improvements
- Frontend optimization techniques
- Infrastructure recommendations
- Security enhancements
- Monitoring and logging
- Deployment strategies

## Development Notes

- The frontend is configured to proxy API requests to `http://localhost:5000` during development
- JWT tokens are stored in localStorage
- All protected routes require a valid JWT token in the Authorization header
- The application uses MongoDB indexes for optimized queries

## Future Enhancements

- [ ] Add refresh token mechanism
- [ ] Implement pagination for task lists
- [ ] Add rate limiting
- [ ] Add email verification
- [ ] Add password reset functionality
- [ ] Add task categories/tags
- [ ] Add task due dates
- [ ] Add task attachments
- [ ] Add real-time updates with WebSockets
- [ ] Add unit and integration tests
- [ ] Add CI/CD pipeline
- [ ] Add Docker containerization
- [ ] Add API documentation with Swagger

## License

This project is created for internship assignment purposes.

## Contact

For questions or issues, please refer to the project documentation or create an issue in the repository.

