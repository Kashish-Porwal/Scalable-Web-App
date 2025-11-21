# How to Run the Application

## Important: Run Backend and Frontend SEPARATELY

### Step 1: Start Backend (Terminal 1)

```bash
cd backend
npm run dev
```

**Expected Output:**
```
Server running on port 5000
MongoDB Connected: ...
```

**This should NOT open a browser!** It's just a server running in the terminal.

### Step 2: Start Frontend (Terminal 2 - NEW TERMINAL WINDOW)

Open a **NEW terminal window/tab** and run:

```bash
cd frontend
npm start
```

**Expected Output:**
- Terminal shows: "Compiled successfully!"
- Browser automatically opens to `http://localhost:3000`
- **This is where the login page appears!**

## Quick Troubleshooting

### If port 3000 is already in use:
```bash
# Kill the process on port 3000
lsof -ti:3000 | xargs kill -9
```

### If port 5000 is already in use:
```bash
# Kill the process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Or use the root-level command (runs both):
```bash
# From root directory
npm run dev
```

This runs both backend and frontend together using `concurrently`.

## What Should Happen:

1. **Backend Terminal**: Shows server logs, no browser opens
2. **Frontend Terminal**: Shows compilation, browser opens with login page
3. **Browser**: Opens to `http://localhost:3000` showing the login page

## Verify Backend is Running:

Test in a new terminal:
```bash
curl http://localhost:5000/api/health
```

Should return: `{"status":"OK","message":"Server is running"}`

