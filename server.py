#!/usr/bin/env python3
"""
Simple HTTP server for the Blue Rose Restaurant digital menu.
Run this script to serve the menu locally for testing QR codes.
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from urllib.parse import urlparse

# Configuration
PORT = 8000
HOST = 'localhost'

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Custom handler to serve files with proper MIME types"""
    
    def end_headers(self):
        # Add CORS headers for QR code functionality
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def do_GET(self):
        # Serve index.html for root path
        if self.path == '/':
            self.path = '/index.html'
        return super().do_GET()

def start_server():
    """Start the HTTP server"""
    try:
        # Change to the directory containing this script
        script_dir = os.path.dirname(os.path.abspath(__file__))
        os.chdir(script_dir)
        
        # Create server
        with socketserver.TCPServer((HOST, PORT), CustomHTTPRequestHandler) as httpd:
            print("=" * 60)
            print("🌹 Blue Rose Restaurant - Digital Menu Server")
            print("=" * 60)
            print(f"📱 Server running at: http://{HOST}:{PORT}")
            print(f"🔗 QR Code will point to: http://{HOST}:{PORT}")
            print("=" * 60)
            print("📋 Instructions:")
            print("1. Open the URL above in your browser")
            print("2. The QR code will be generated automatically")
            print("3. Test QR code scanning with your phone")
            print("4. Press Ctrl+C to stop the server")
            print("=" * 60)
            
            # Try to open browser automatically
            try:
                webbrowser.open(f'http://{HOST}:{PORT}')
                print("🌐 Browser opened automatically")
            except:
                print("⚠️  Could not open browser automatically")
                print(f"   Please manually open: http://{HOST}:{PORT}")
            
            print("\n🚀 Server started successfully!")
            print("   Scan the QR code with your phone to test the menu")
            
            # Start serving
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n\n🛑 Server stopped by user")
        print("👋 Thank you for using Blue Rose Restaurant digital menu!")
        sys.exit(0)
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"❌ Error: Port {PORT} is already in use")
            print("   Try a different port or stop the other server")
        else:
            print(f"❌ Error starting server: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    start_server()
    
