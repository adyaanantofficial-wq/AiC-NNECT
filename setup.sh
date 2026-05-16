#!/bin/bash

# Connect Platform - Setup Script
# Run this to install dependencies for both frontend and backend

echo "🚀 Setting up Connect Platform..."

# Frontend Setup
echo ""
echo "📦 Installing Frontend Dependencies..."
cd frontend
npm install --legacy-peer-deps
if [ $? -eq 0 ]; then
    echo "✅ Frontend setup complete!"
else
    echo "❌ Frontend setup failed"
    exit 1
fi

# Backend Setup
cd ../backend
echo ""
echo "📦 Installing Backend Dependencies..."
npm install --legacy-peer-deps
if [ $? -eq 0 ]; then
    echo "✅ Backend setup complete!"
else
    echo "❌ Backend setup failed"
    exit 1
fi

echo ""
echo "✨ Setup complete! You can now run:"
echo "  - Frontend: cd frontend && npm run dev"
echo "  - Backend: cd backend && npm run dev"
