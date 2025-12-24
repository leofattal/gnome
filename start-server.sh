#!/bin/bash

# Gnome Throw - Local Development Server Launcher
# Simple script to start a local HTTP server for development

echo "🎯 Starting Gnome Throw Development Server..."
echo ""

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    echo "Using Python 3 HTTP Server"
    echo "Server running at: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
# Check if Python 2 is available
elif command -v python &> /dev/null; then
    echo "Using Python 2 HTTP Server"
    echo "Server running at: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m SimpleHTTPServer 8000
# Check if Node.js/npx is available
elif command -v npx &> /dev/null; then
    echo "Using Node.js HTTP Server"
    echo "Server running at: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    npx http-server -p 8000
# Check if PHP is available
elif command -v php &> /dev/null; then
    echo "Using PHP Built-in Server"
    echo "Server running at: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    php -S localhost:8000
else
    echo "❌ Error: No suitable HTTP server found!"
    echo ""
    echo "Please install one of the following:"
    echo "  - Python 3: https://www.python.org/downloads/"
    echo "  - Node.js: https://nodejs.org/"
    echo "  - PHP: https://www.php.net/"
    echo ""
    echo "Or open index.html directly in your browser (some features may not work)"
    exit 1
fi
