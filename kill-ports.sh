#!/bin/bash

# Kill processes on port 5000 (backend)
echo "Killing processes on port 5000..."
lsof -ti:5000 | xargs kill -9 2>/dev/null
pkill -f "node.*server.js" 2>/dev/null
pkill -f nodemon 2>/dev/null

# Kill processes on port 3000 (frontend)
echo "Killing processes on port 3000..."
lsof -ti:3000 | xargs kill -9 2>/dev/null
pkill -f "react-scripts" 2>/dev/null

sleep 1

# Verify ports are free
if lsof -ti:5000 > /dev/null 2>&1; then
    echo "⚠️  Port 5000 is still in use"
else
    echo "✅ Port 5000 is free"
fi

if lsof -ti:3000 > /dev/null 2>&1; then
    echo "⚠️  Port 3000 is still in use"
else
    echo "✅ Port 3000 is free"
fi

