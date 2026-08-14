@echo off
echo Starting KodNest Job Portal...

echo Starting Node.js Backend...
start cmd /k "cd backend && npm install && npm start"

echo Starting React Frontend...
start cmd /k "cd frontend && npm install && npm run dev"

echo Both Frontend and Backend are starting in separate windows!
pause
