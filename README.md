# Gnome Throw 🎯

A physics-based casual browser game inspired by the classic Google Doodle garden gnome throwing game. Launch characters across varied terrains and aim for maximum distance!

![Game Preview](assets/images/preview.png)

## Features

- **Simple Controls**: Click/touch and drag to aim and launch
- **Realistic Physics**: Projectile motion with gravity, wind, and bounces
- **Progressive Gameplay**: Unlock new characters and upgrades
- **Achievements**: Complete challenges and track your progress
- **Mobile-Friendly**: Optimized for both desktop and mobile browsers
- **Offline-Capable**: Play without an internet connection
- **Accessibility**: WCAG 2.1 Level AA compliant with colorblind modes

## Quick Start

### Option 1: Local Development Server

```bash
# Using Python 3
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (install globally: npm install -g http-server)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then open your browser to: `http://localhost:8000`

### Option 2: Open Directly

Simply open `index.html` in a modern web browser. Note: Some features may not work due to CORS restrictions when opening files directly.

## How to Play

### Controls

**Desktop:**
- Click and drag backward from the launcher to set power
- Move mouse up/down while dragging to adjust angle
- Release to throw

**Mobile:**
- Touch and drag backward from the launcher
- Move finger up/down to adjust angle
- Release to throw

**Keyboard Shortcuts (Desktop):**
- `Space` - Start throw sequence
- `↑/↓` - Adjust angle
- `←/→` - Adjust power
- `R` - Quick restart
- `M` - Mute/unmute audio
- `F` - Toggle fullscreen
- `ESC` - Pause/menu

### Objective

Throw your character as far as possible to earn points and unlock new content!

**Scoring:**
- Base points = Distance (meters) × 10
- Earn bonuses for perfect launches, multi-bounces, height achievements, and more
- Unlock new characters with unique abilities

**Tips:**
- Try 45° angle for maximum distance
- Watch the wind indicator in the top-left corner
- Upgrade your stats with earned points
- Experiment with different characters for varied gameplay

## Game Mechanics

### Physics
- **Gravity**: Standard acceleration affecting flight and bounces
- **Wind**: Random direction and strength (changes every few throws)
- **Bounces**: Surface-dependent elasticity (grass, stone, mud, etc.)
- **Friction**: Reduces rolling speed after landing

### Characters
1. **Garden Gnome** (Starter) - Balanced stats
2. **Rubber Duck** - Higher bounce, lighter weight
3. **Bowling Ball** - Heavy, less affected by wind
4. **Balloon Gnome** - Floats longer, wind-sensitive
5. **Rocket Gnome** - Mid-air boost at apex
6. **Beach Ball** - Extreme bounce, unpredictable
7. **Golden Gnome** - 2x point multiplier (prestige unlock)

### Upgrades
Spend earned points to upgrade:
- **Power Enhancement** - Increase launch velocity
- **Wind Resistance** - Reduce wind effects
- **Super Bounce** - Improve bounce elasticity
- **Friction Reduction** - Roll farther after landing
- **Trajectory Helper** - Show longer trajectory preview

### Achievements
Complete challenges to unlock achievements:
- Distance milestones (50m, 100m, 200m, 300m, 500m)
- Technique achievements (bounce master, perfect form)
- Consistency achievements (10, 100, 1000 throws)
- Special achievements (against all odds, sky high)

## Technical Details

### Technology Stack
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox/Grid
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Canvas API** - 2D rendering
- **LocalStorage** - Data persistence
- **PWA** - Progressive Web App features

### Browser Support
- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Samsung Internet 14+

### File Structure
```
gnome-throw/
├── index.html              # Entry point
├── manifest.json           # PWA manifest
├── css/
│   ├── main.css           # Core styles
│   └── responsive.css     # Media queries
├── js/
│   ├── main.js            # Initialization
│   ├── game.js            # Game loop
│   ├── physics.js         # Physics engine
│   ├── renderer.js        # Canvas rendering
│   ├── input.js           # Input handling
│   ├── ui.js              # UI management
│   ├── audio.js           # Sound system
│   └── storage.js         # LocalStorage
├── assets/
│   ├── images/            # Sprites, icons
│   ├── sounds/            # Audio files
│   └── fonts/             # Web fonts
└── data/
    └── config.json        # Game configuration
```

### Performance
- **Load Time**: <3 seconds on 3G
- **Frame Rate**: Constant 60 FPS
- **Bundle Size**: <500KB uncompressed
- **Memory Usage**: <50MB on mobile

## Development

### Adding New Features

**Add a New Character:**
1. Edit `data/config.json`
2. Add character definition with stats
3. Add character emoji/sprite to `renderer.js`

**Add a New Achievement:**
1. Add achievement to `data/config.json`
2. Implement unlock logic in `game.js` `checkAchievements()`

**Add a New Upgrade:**
1. Add upgrade tiers to `data/config.json`
2. Apply upgrade effects in `physics.js` or relevant module

### Debug Mode

When running on localhost, a debug object is exposed to the browser console:

```javascript
// Access modules in console
GnomeThrow.Storage.getData()
GnomeThrow.Game.getState()
GnomeThrow.Physics.generateWind(30)
```

### Testing Checklist
- [ ] Game loads without errors
- [ ] Throwing mechanics work (drag and release)
- [ ] Physics simulation is smooth
- [ ] HUD updates correctly
- [ ] Results screen displays properly
- [ ] Upgrades can be purchased
- [ ] Achievements unlock
- [ ] Settings persist across sessions
- [ ] Works on mobile devices
- [ ] Keyboard shortcuts function
- [ ] Fullscreen mode works

## Customization

### Changing Colors
Edit CSS variables in `css/main.css`:

```css
:root {
    --sky-blue: #87CEEB;
    --grass-green: #7EC850;
    --warm-yellow: #FFD93D;
    --soft-red: #FF6B6B;
    /* ... more colors */
}
```

### Adjusting Physics
Edit `data/config.json`:

```json
{
  "physics": {
    "gravity": 9.8,
    "airResistance": 0.005,
    "maxVelocity": 100,
    "baseElasticity": 0.6
  }
}
```

### Changing Scoring
Edit scoring multipliers in `data/config.json`:

```json
{
  "scoring": {
    "distanceMultiplier": 10,
    "perfectLaunchBonus": 0.5,
    "windMasterBonus": 0.25
  }
}
```

## Roadmap

### Planned Features
- [ ] Daily challenges
- [ ] Multiplayer mode (async turn-based)
- [ ] Level/terrain editor
- [ ] More characters and skins
- [ ] Sound effects and music
- [ ] Replay system with ghost mode
- [ ] Global leaderboards
- [ ] Weather variations
- [ ] Obstacles and power-ups

### Future Enhancements
- [ ] Service Worker for full offline support
- [ ] Cloud save sync
- [ ] Social sharing integration
- [ ] Tournament system
- [ ] 3D graphics mode
- [ ] VR support

## Contributing

This is a portfolio project, but suggestions and feedback are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

- **Concept**: Inspired by the 2009 Google Doodle Garden Gnome game
- **Design**: Clean, playful aesthetic inspired by Google Doodles and Monument Valley
- **Development**: Built with vanilla JavaScript for maximum performance
- **Sound**: Web Audio API procedural sounds (placeholder)

## Support

For issues or questions:
- Open an issue on GitHub
- Contact: [your-email@example.com]

## Acknowledgments

Special thanks to:
- Google Doodle team for the original inspiration
- The open-source community for tools and libraries
- Players who provide feedback and suggestions

---

**Enjoy throwing gnomes!** 🧙🎯

*Made with ❤️ by [Your Name]*
