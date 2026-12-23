#!/bin/bash
# Setup script for African Vineyard Spa Booking System

echo "=================================="
echo "African Vineyard Spa Booking Setup"
echo "=================================="
echo ""

# Check if .env exists
if [ -f .env ]; then
  echo "✓ .env file already exists"
else
  echo "Creating .env file..."
  cp .env.example .env
  echo "✓ .env file created - please edit with your MongoDB URI"
fi

# Check if node_modules exists
if [ -d "node_modules" ]; then
  echo "✓ Dependencies already installed"
else
  echo "Installing dependencies..."
  npm install
  echo "✓ Dependencies installed"
fi

# Create uploads directory
mkdir -p uploads/spa-photos
echo "✓ Uploads directory ready"

echo ""
echo "Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env with your MongoDB connection URI"
echo "2. Run: npm start"
echo "3. Visit: http://localhost:5000"
echo ""
