# Getting Started with Gnome Throw

Welcome! This guide will help you get the game up and running in minutes.

## Quick Start (3 Steps)

### 1. Start the Server

**Mac/Linux:**
```bash
./start-server.sh
```

**Windows:**
```bash
python -m http.server 8000
```

### 2. Open Your Browser

Navigate to: **http://localhost:8000**

### 3. Play!

Click "QUICK PLAY" and start throwing!

## First Time Playing?

### Controls at a Glance

**Desktop:**
1. Click and hold on the game screen
2. Drag backward to increase power
3. Drag up/down to adjust angle
4. Release to throw!

**Mobile:**
1. Touch and hold
2. Drag to aim
3. Release to launch

### Quick Tips

- **Best angle**: Try 45° for maximum distance
- **Watch the wind**: Arrow in top-left shows direction and strength
- **Earn points**: Distance traveled = points earned
- **Unlock stuff**: Use points to upgrade abilities and unlock new characters

## What's Next?

### Explore the Game

1. **Try the Upgrades**
   - Click "UPGRADES" from main menu
   - Spend earned points to improve your throws

2. **Check Achievements**
   - Click "ACHIEVEMENTS" to see what you can unlock
   - Each achievement unlocks rewards

3. **Adjust Settings**
   - Click "SETTINGS" to customize controls
   - Change volume, sensitivity, and accessibility options

### Game Progression

**Short-term goals (first 15 minutes):**
- Reach 100 meters (unlocks Rubber Duck)
- Get 10 bounces in one throw (unlocks Bowling Ball)
- Score 5,000 points in one throw

**Medium-term goals (1-2 hours):**
- Unlock all 7 characters
- Purchase first upgrade tier for all stats
- Complete 10+ achievements

**Long-term goals (5+ hours):**
- Max out all upgrades
- Complete all achievements
- Unlock Golden Gnome (prestige character)
- Master the physics for consistent 300m+ throws

## Troubleshooting

### Game won't load?
- Make sure you're running a local server (not opening file:// directly)
- Check browser console (F12) for errors
- Ensure all files are present (see project structure below)

### Controls not working?
- Try refreshing the page
- Check if JavaScript is enabled
- Clear browser cache and reload

### Performance issues?
- Close other browser tabs
- Disable browser extensions
- Check Settings → reduce effects if needed

### Data not saving?
- Browser must allow LocalStorage
- Check if in private/incognito mode
- Look for browser security warnings

## Project Structure

```
gnome/
├── index.html          ← Main entry point
├── manifest.json       ← PWA configuration
├── start-server.sh     ← Easy server launcher
├── README.md           ← Full documentation
├── GETTING_STARTED.md  ← This file!
│
├── css/
│   ├── main.css        ← Core styles
│   └── responsive.css  ← Mobile/tablet styles
│
├── js/
│   ├── main.js         ← App initialization
│   ├── game.js         ← Game loop & logic
│   ├── physics.js      ← Physics calculations
│   ├── renderer.js     ← Canvas drawing
│   ├── input.js        ← Mouse/touch/keyboard
│   ├── ui.js           ← Menus and HUD
│   ├── audio.js        ← Sound effects
│   └── storage.js      ← Save/load data
│
├── data/
│   └── config.json     ← Game configuration
│
└── assets/
    ├── images/         ← Icons, sprites (placeholder)
    ├── sounds/         ← Audio files (placeholder)
    └── fonts/          ← Custom fonts (placeholder)
```

## Development Tips

### Debug Mode

When running on localhost, open browser console (F12) and type:

```javascript
// View all player data
GnomeThrow.Storage.getData()

// Get current game state
GnomeThrow.Game.getState()

// Test wind generation
GnomeThrow.Physics.generateWind(30)

// Reset all progress (careful!)
GnomeThrow.Storage.reset()
```

### Making Changes

**Edit game constants:**
- Open `data/config.json`
- Modify values (gravity, scoring, upgrade costs, etc.)
- Reload page to see changes

**Change colors:**
- Open `css/main.css`
- Edit CSS variables at top of file
- Save and refresh browser

**Adjust physics:**
- Open `data/config.json` → "physics" section
- Tweak gravity, air resistance, elasticity
- Experiment!

## Next Steps

Ready to dive deeper? Check out:

- **[README.md](README.md)** - Full documentation
- **[PRD.md](PRD.md)** - Complete product requirements
- **Browser DevTools** - Inspect and debug

## Need Help?

- Check the [README.md](README.md) for detailed info
- Look at browser console for error messages
- Review `data/config.json` for game settings

## Have Fun!

Remember: This is a **casual game** meant to be:
- ✅ Easy to learn
- ✅ Hard to master
- ✅ Fun to experiment with
- ✅ Relaxing and satisfying

Don't stress about high scores at first—just enjoy the physics and try different approaches!

**Now go throw some gnomes!** 🎯🧙

---

*Tip: Press `M` to mute sound, `F` for fullscreen, `ESC` to pause*
