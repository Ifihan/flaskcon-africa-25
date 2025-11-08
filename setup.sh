#!/bin/bash

# Meeting Notes Transcriber - Quick Setup Script

echo "🚀 Setting up Meeting Notes Transcriber..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.9 or higher."
    exit 1
fi

echo "✅ Python 3 found"

# Create virtual environment
echo "📦 Creating virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "📥 Installing dependencies..."
pip install -r requirements.txt

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo ""
    echo "⚠️  IMPORTANT: Please edit .env and add your Google Cloud project ID"
    echo "   Get your API key from: https://console.cloud.google.com"
    echo ""
else
    echo "✅ .env file already exists"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env and add your GOOGLE_CLOUD_PROJECT"
echo "2. Run: source venv/bin/activate"
echo "3. Run: python main.py"
echo "4. Visit: http://localhost:8080"
echo ""
