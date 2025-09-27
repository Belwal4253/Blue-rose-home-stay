# Blue Rose Restaurant - Digital Menu QR Code System

A modern, responsive digital menu system that can be accessed via QR code scanning. Perfect for restaurants looking to provide contactless menu access to customers.

## Features

- 📱 **Mobile-First Design**: Optimized for smartphone viewing
- 🎨 **Modern UI**: Beautiful, professional restaurant theme
- 📊 **Category Navigation**: Easy browsing through menu sections
- 🔗 **QR Code Generation**: Automatic QR code for easy sharing
- 📱 **Touch Support**: Swipe navigation for mobile devices
- ⌨️ **Keyboard Navigation**: Arrow key support for desktop
- 🎯 **Responsive**: Works on all device sizes

## Menu Sections

- **Appetizers**: Starters and salads
- **Main Courses**: Entrees and main dishes  
- **Desserts**: Sweet endings
- **Beverages**: Drinks and cocktails

## Quick Start

1. **Local Testing**: Simply open `index.html` in your web browser
2. **Web Server**: For QR code functionality, serve the files through a web server
3. **QR Code**: The QR code will automatically generate with the current URL

## Deployment Options

### Option 1: GitHub Pages (Free)
1. Upload files to a GitHub repository
2. Enable GitHub Pages in repository settings
3. Access via `https://yourusername.github.io/repository-name`

### Option 2: Netlify (Free)
1. Drag and drop the project folder to netlify.com
2. Get instant deployment with custom URL
3. QR code will work immediately

### Option 3: Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

## Customization

### Menu Items
Edit the HTML in `index.html` to update menu items, prices, and descriptions.

### Styling
Modify `styles.css` to change colors, fonts, and layout:
- Primary color: `#3498db` (blue)
- Accent color: `#e74c3c` (red)
- Background: Gradient from `#667eea` to `#764ba2`

### Restaurant Information
Update the header section in `index.html`:
- Restaurant name
- Tagline
- Logo/icon

### Contact Information
Modify the footer section in `index.html`:
- Phone number
- Address
- Hours

## QR Code Usage

1. **Generate QR Code**: The system automatically creates a QR code
2. **Print QR Code**: Print the QR code and place on tables
3. **Customer Experience**: Customers scan QR code → Menu opens on their phone
4. **No App Required**: Works in any web browser

## Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Technical Details

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox/grid
- **Vanilla JavaScript**: No frameworks required
- **QR Code Library**: qrcode.js for QR generation
- **Font Awesome**: Icons
- **Google Fonts**: Typography

## File Structure

```
blue-rose-project/
├── index.html          # Main menu page
├── styles.css          # Styling and responsive design
├── script.js           # Interactive functionality
└── README.md           # This file
```

## Support

For questions or customization help, refer to the code comments in each file or contact your web developer.

---

**Blue Rose Restaurant** - Bringing fine dining to the digital age 🌹
