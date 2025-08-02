#!/bin/bash

echo "🚀 Starting Universal Unit Converter Server..."
echo ""

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    echo "✅ Using Python 3 server"
    echo "📱 Your app will be available at:"
    echo "   http://localhost:8000"
    echo ""
    echo "🌐 To access from your phone (same WiFi):"
    echo "   1. Find your computer's IP address:"
    echo "      ifconfig | grep 'inet ' | grep -v 127.0.0.1"
    echo "   2. Open Chrome on your phone and go to:"
    echo "      http://YOUR_IP:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Using Python server"
    echo "📱 Your app will be available at:"
    echo "   http://localhost:8000"
    echo ""
    echo "🌐 To access from your phone (same WiFi):"
    echo "   1. Find your computer's IP address:"
    echo "      ifconfig | grep 'inet ' | grep -v 127.0.0.1"
    echo "   2. Open Chrome on your phone and go to:"
    echo "      http://YOUR_IP:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m SimpleHTTPServer 8000
elif command -v node &> /dev/null; then
    echo "✅ Using Node.js server"
    echo "📱 Your app will be available at:"
    echo "   http://localhost:8080"
    echo ""
    echo "🌐 To access from your phone (same WiFi):"
    echo "   1. Find your computer's IP address:"
    echo "      ifconfig | grep 'inet ' | grep -v 127.0.0.1"
    echo "   2. Open Chrome on your phone and go to:"
    echo "      http://YOUR_IP:8080"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    npx http-server -p 8080 --cors
else
    echo "❌ No suitable server found"
    echo ""
    echo "Please install one of the following:"
    echo "  - Python 3: brew install python3"
    echo "  - Node.js: brew install node"
    echo ""
    echo "Or simply open index.html directly in your browser!"
    exit 1
fi 