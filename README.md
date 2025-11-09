# CEG Alumni Reunion Landing Page

A beautiful "Coming Soon" landing page built with React.js for the College of Engineering Guindy (CEG) 20-year reunion celebration.

## Features

- Built with React 18
- Responsive design that works on all devices
- Gradient background matching the original design
- Handwritten-style fonts (Caveat & Quicksand)
- Animated emoji with pulse effect
- Clean, modern layout
- Optimized for performance

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Add Your Image

- Place your college image in the `public` folder as `college-image.jpg`
- Or update the image path in `src/App.jsx` (line 14) to match your image filename

### 3. Run the Development Server

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
LandingPage/
├── public/
│   ├── index.html
│   └── college-image.jpg (add your image here)
├── src/
│   ├── App.jsx          # Main component
│   ├── App.css          # Styling
│   ├── index.js         # Entry point
│   └── index.css        # Global styles
├── package.json
└── README.md
```

## Customization

### Update Text Content

Edit `src/App.jsx`:
- Line 8: Change "Coming soon ..." heading
- Line 9-11: Update subtitle text
- Line 20: Modify anniversary date
- Line 21-23: Update anniversary message

### Change Colors

Edit `src/App.css`:
- `.coming-soon` and `.remember-text` (color: #d67777): Heading color
- `body` background: Gradient colors
- `.years-text` and `.subtitle` (color: #2c3e50): Text color

### Modify Fonts

The app uses Google Fonts:
- **Caveat**: Handwritten style for headings
- **Quicksand**: Clean sans-serif for body text

To change fonts, update:
1. The `@import` statement in `src/App.css` (line 1)
2. `font-family` properties throughout `src/App.css`

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Scripts

- `npm start`: Run development server
- `npm run build`: Create production build
- `npm test`: Run tests
- `npm run eject`: Eject from Create React App (irreversible)

## Technologies Used

- React 18.2.0
- React Scripts 5.0.1
- Google Fonts (Caveat, Quicksand)
- CSS3 with animations

## License

Free to use and modify for your alumni event.
