#!/bin/bash

echo "🚀 Setting up PSG Lab Track Backend..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if PostgreSQL is running
echo "🔍 Checking PostgreSQL connection..."
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    exit 1
fi

# Create database
echo "🗄️  Creating database..."
psql -U postgres -c "CREATE DATABASE psg_lab_track;" 2>/dev/null || echo "Database already exists"

# Run migrations
echo "📊 Running migrations..."
npm run migrate

# Seed database
echo "🌱 Seeding database..."
npm run seed

echo ""
echo "✅ Setup complete!"
echo ""
echo "📧 Test credentials:"
echo "   Email: principal@psg.edu | Password: password123"
echo "   Email: hod.cse@psg.edu | Password: password123"
echo "   Email: faculty.cse@psg.edu | Password: password123"
echo "   Email: lab.cse@psg.edu | Password: password123"
echo ""
echo "🚀 Start the server with: npm run dev"
