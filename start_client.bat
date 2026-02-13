@echo off
cd client
if not exist node_modules (
    echo Installing dependencies...
    npm install
)
echo Starting Frontend (Vite)...
node "node_modules/vite/bin/vite.js" --force --host
pause
