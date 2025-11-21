# Quick Start Guide

Follow these steps to get the application running quickly.

## Prerequisites Check

1. **Node.js**: Check if installed
   ```bash
   node --version  # Should be v14 or higher
   ```

2. **MongoDB**: 
   - Option 1: Install MongoDB locally
   - Option 2: Use MongoDB Atlas (free tier available)
   - Option 3: Use Docker: `docker run -d -p 27017:27017 mongo`

3. **npm**: Should come with Node.js
   ```bash
   npm --version
   ```

## Step-by-Step Setup

### 1. Backend Setup (Terminal 1)

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scalable-web-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
JWT_EXPIRE=7d
NODE_ENV=development
EOF

# Start the server
npm run dev
```

The backend should now be running on `http://localhost:5000`

### 2. Frontend Setup (Terminal 2)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend should automatically open in your browser at `http://localhost:3000`

## Testing the Application

1. **Register a new user**:
   - Go to `http://localhost:3000/register`
   - Fill in name, email, and password
   - Click "Register"

2. **Login**:
   - Go to `http://localhost:3000/login`
   - Enter your credentials
   - Click "Sign in"

3. **Dashboard**:
   - You'll be redirected to the dashboard
   - View your profile
   - Create, edit, and delete tasks
   - Use search and filters

## Testing with Postman

1. Import `postman_collection.json` into Postman
2. Start with the "Register" or "Login" request
3. The token will be automatically saved to the collection variable
4. Use other requests to test the API

## Troubleshooting

### Backend Issues

**MongoDB Connection Error**:
- Make sure MongoDB is running
- Check the `MONGODB_URI` in `.env` file
- For MongoDB Atlas, ensure your IP is whitelisted

**Port Already in Use**:
- Change the `PORT` in `.env` file
- Or kill the process using port 5000

### Frontend Issues

**Cannot connect to backend**:
- Make sure backend is running on port 5000
- Check the proxy setting in `frontend/package.json`
- Check browser console for CORS errors

**Styles not loading**:
- Make sure TailwindCSS is properly installed
- Try rebuilding: `npm run build`

## Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API details
- Review [SCALING_NOTES.md](./SCALING_NOTES.md) for production considerations

