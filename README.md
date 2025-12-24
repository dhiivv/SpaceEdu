# SpaceEdu — Explore the Cosmos

A modern, educational space exploration website featuring interactive planet profiles, mission timelines, and astronomical data visualizations.

## Features

### 🏠 Home Page
- Animated starry background
- Solar system overview
- Quick stats about our cosmic neighborhood
- Milky Way galaxy information

### 🪐 Planet Profiles
Interactive pages for all planets (Mercury through Neptune) plus dwarf planets featuring:
- Detailed planet information with rotating 3D visualizations
- "At a Glance" data cards (distance, orbit, gravity, etc.)
- Interactive seasons & axial tilt simulator
- Earth-Moon dynamics visualization (for Earth)
- Human footprint analysis
- Exploration timeline
- Responsive design with smooth animations

### 🚀 Missions
- Comprehensive timeline of space missions
- Filter by Past, Active, and Upcoming missions
- Mission details including dates, agencies, and destinations

### 🔭 Observatory
- Real-time moon phase display
- Sunrise/sunset times
- Visible planets tonight
- ISS tracker with position data
- Upcoming ISS passes
- Astronomy events calendar

### 📝 Blog
- Explainers, Q&As, and infographics
- Filterable content categories
- Newsletter subscription

### 🎓 Enroll
- Course catalog with detailed descriptions
- Interactive enrollment form
- Student testimonials
- Multiple learning paths from beginner to advanced

## Project Structure

```
SpaceEdu/
├── index.html              # Home page
├── missions.html           # Space missions timeline
├── observatory.html        # Sky tonight & ISS tracker
├── blog.html              # Blog posts and articles
├── enroll.html            # Course enrollment
├── planets/
│   └── earth.html         # Planet profile template (Earth)
├── css/
│   ├── style.css          # Main styles & home page
│   ├── planet.css         # Planet profile styles
│   ├── missions.css       # Missions page styles
│   ├── observatory.css    # Observatory page styles
│   ├── blog.css           # Blog page styles
│   └── enroll.css         # Enrollment page styles
├── js/
│   ├── main.js            # Core functionality
│   ├── planet.js          # Planet interactive features
│   ├── missions.js        # Missions filtering
│   ├── observatory.js     # Sky data & ISS tracking
│   ├── blog.js            # Blog filtering
│   └── enroll.js          # Enrollment form handling
└── .github/
    └── copilot-instructions.md

```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid, Flexbox, animations
- **JavaScript** - Interactive features and DOM manipulation
- **CSS Variables** - Consistent theming
- **Intersection Observer API** - Scroll animations

## Getting Started

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. No build process or dependencies required!

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## Features Highlights

### Accessibility
- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- High contrast color scheme

### Responsive Design
- Mobile-first approach
- Fluid typography
- Flexible grid layouts
- Touch-friendly interactive elements

### Performance
- Pure CSS animations
- Optimized image loading
- Minimal JavaScript footprint
- No external dependencies

## Future Enhancements

- [ ] Additional planet profile pages (Mercury, Venus, Mars, etc.)
- [ ] Real ISS tracking API integration
- [ ] Live astronomy data feeds
- [ ] User accounts and progress tracking
- [ ] Interactive quizzes
- [ ] 3D planet models with WebGL
- [ ] Dark/light theme toggle

## Design Theme

**Color Palette:**
- Background: Deep space black (#0a0a0f)
- Primary: Indigo (#6366f1)
- Secondary: Pink (#ec4899)
- Text: White with gray variants

**Typography:**
- System fonts for optimal performance
- Responsive sizing
- Hierarchical structure

## Contributing

This is an educational project. Feel free to:
- Add more planet profiles using earth.html as a template
- Enhance interactive features
- Improve accessibility
- Add real-time data integrations

## License

Free to use for educational purposes.

## Credits

Created with GitHub Copilot
SpaceEdu © 2025

---

**Start your cosmic journey today!** 🌌✨
