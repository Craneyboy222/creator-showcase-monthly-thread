#!/bin/bash

# Build the frontend
cd frontend
npm run build
cd ..

# Build the backend
npm run build:backend

# Bundle the application
mkdir -p dist
cp -r frontend/build dist/frontend
cp -r backend/build dist/backend

# Ensure correct permissions
chmod -R 755 dist

echo "Build complete!"