# Payzie Landing Page

A beautiful, modern landing page for Payzie built with the "Sandy Shores" design theme.

## Features

- 🎨 **Beautiful Design**: Matches Payzie's "Sandy Shores" theme with warm beige background (#FFE2AF) and bright teal accents (#79C9C5)
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- ✨ **Modern UI**: Glassmorphism effects, smooth animations, and gradient accents
- 📧 **Waitlist Form**: Email collection form with validation and success states
- 🚀 **Performance**: Lightweight, fast-loading, and optimized

## Structure

```
landing-page/
├── index.html      # Main HTML structure
├── styles.css      # All styling (Payzie theme)
├── script.js       # Interactive functionality
└── README.md       # This file
```

## Usage

### Local Development

Simply open `index.html` in a web browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

### Production Deployment

**Quick Deploy (Recommended)**: Use Netlify Drop - drag & drop your `landing-page` folder to [netlify.com/drop](https://app.netlify.com/drop)

**Other Options**:
- **GitHub Pages**: Upload to GitHub repository, enable Pages in settings
- **Vercel**: Import folder or connect GitHub repository
- **Surge.sh**: `cd landing-page && surge`

See `DEPLOYMENT.md` for detailed instructions on all hosting options.

## Customization

### Colors

All colors are defined in CSS variables at the top of `styles.css`:

```css
:root {
    --bg-beige: #FFE2AF;
    --primary-teal: #79C9C5;
    --text-navy: #2C3E50;
    /* ... */
}
```

### Content

- Update hero text in `index.html` (lines ~30-40)
- Modify features in the `.features-grid` section
- Edit "How It Works" steps in the `.steps` section
- Customize waitlist messaging in the `.waitlist` section

### Waitlist

The waitlist form automatically saves emails to the browser's localStorage. 

**To retrieve waitlist emails:**
1. Open browser console (F12)
2. Run: `JSON.parse(localStorage.getItem('payzie_waitlist') || '[]')`
3. Copy the emails or export as needed

**To export all emails:**
```javascript
const emails = JSON.parse(localStorage.getItem('payzie_waitlist') || '[]')
  .map(e => e.email)
  .join('\n');
console.log(emails); // Copy and paste into a text file
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- The waitlist form stores emails in localStorage - retrieve via browser console
- All images/icons use SVG icons for professional appearance
- The page uses Google Fonts (Inter) - ensure internet connection or host fonts locally
- See `DOMAIN_OPTIONS.md` for email setup options

## License

Part of the Payzie project.
