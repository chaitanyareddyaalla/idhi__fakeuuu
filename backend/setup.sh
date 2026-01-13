#!/bin/bash

# This script helps complete the backend setup
# Run from the backend directory: bash setup.sh

echo "Setting up Chennai Local Train Routes Backend..."

# Create directories
echo "Creating directory structure..."
mkdir -p src/{config,constants,middlewares,utils,modules/{auth,stations,trains,routes,delays,places,emergency,users},seed}

# Install dependencies
echo "Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
  echo "Creating .env file..."
  cp .env.example .env
  echo "Please update .env with your MongoDB URI and other configurations"
fi

echo ""
echo "Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env with your MongoDB connection string"
echo "2. Start MongoDB: mongod"
echo "3. Run development server: npm run dev"
echo "4. Seed database: npm run seed"
echo ""
echo "API will be available at http://localhost:5000"
echo "Swagger docs at http://localhost:5000/api-docs"
