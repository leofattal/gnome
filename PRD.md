# Product Requirements Document: Gnome Throw

**Version:** 1.0
**Date:** December 19, 2025
**Status:** Draft

---

## 1. Overview & Goals

### Game Concept
Gnome Throw is a physics-based casual browser game inspired by the classic Google Doodle garden gnome throwing game. Players control a launching mechanism (catapult, slingshot, or cannon) to throw characters and objects across varied terrains, aiming to maximize distance, hit targets, or complete specific challenges.

### Inspiration
Drawing from the beloved 2009 Google Doodle celebrating the Garden Gnome, this game captures the simple joy of launching objects and watching physics play out. The core appeal lies in the "one more try" loop where players continuously refine their technique to achieve better results.

### Core Goals
- **Primary:** Maximize throwing distance to beat personal and global high scores
- **Secondary:** Hit specific targets or zones for bonus points
- **Tertiary:** Complete achievements and unlock new content through skill progression

### Design Pillars
1. **Immediate Fun:** Players understand the game within 5 seconds
2. **Physics Mastery:** Depth comes from understanding and exploiting game physics
3. **Satisfying Feedback:** Every throw feels impactful with clear visual and audio responses
4. **Endless Replayability:** Always something new to unlock or improve

---

## 2. Target Audience

### Primary Audience
- **Age Range:** 8-35 years old
- **Gaming Experience:** Casual players, non-gamers comfortable with simple controls
- **Context:** Short play sessions during breaks (work, school, commute)
- **Motivation:** Quick entertainment, stress relief, competitive high scores

### Secondary Audience
- **Students:** Playing during free time between classes
- **Office Workers:** Quick mental break from work tasks
- **Mobile Gamers:** Fans of Angry Birds, Flappy Bird, and other physics-based games
- **Nostalgia Seekers:** Players who enjoyed classic Flash games and Google Doodles

### User Personas

**Persona 1: "Break-Time Beth"**
- 28-year-old marketing professional
- Plays during coffee breaks (5-10 minute sessions)
- Wants simple, satisfying gameplay without commitment
- Competitive with coworkers' high scores

**Persona 2: "High Score Henry"**
- 17-year-old student
- Enjoys mastering game mechanics
- Shares achievements on social media
- Plays 20-30 minute sessions to unlock everything

**Persona 3: "Casual Carol"**
- 42-year-old parent
- Plays occasionally on mobile while waiting
- Appreciates cute visuals and simple controls
- Not interested in complex systems

---

## 3. Core Gameplay Mechanics

### Launch Mechanics

#### Power & Angle Control
**Desktop (Mouse):**
- Click and hold on the launcher
- Drag backward to increase power (visual rubber-band effect)
- Drag up/down to adjust angle (angle indicator shows trajectory)
- Release to throw

**Mobile (Touch):**
- Touch and hold on the launcher
- Same drag mechanics as desktop
- Haptic feedback at power milestones (25%, 50%, 75%, 100%)

**Visual Indicators:**
- Dotted trajectory line showing predicted path (first 2-3 seconds)
- Power meter (0-100%) displayed near launcher
- Angle degree indicator (-45° to 85°)
- Wind direction and strength arrow in corner

### Physics System

#### Core Physics Rules
```
Projectile Motion:
- Initial velocity determined by power (0-100 units/second)
- Launch angle affects horizontal vs. vertical velocity
- Gravity constant: 9.8 m/s² (adjustable for game feel)
- Air resistance: minimal drag coefficient (realistic but forgiving)
```

#### Environmental Factors
1. **Wind:**
   - Randomly changes direction and strength (0-30% of throw power)
   - Visual indicator: cloud puffs, arrow, and percentage
   - Changes every 3-5 throws to prevent frustration

2. **Gravity:**
   - Standard downward acceleration
   - Affects both flight and bounce behavior

3. **Bounce Dynamics:**
   - Elasticity coefficient: 0.6 (loses 40% energy per bounce)
   - Surface-dependent: grass (0.6), stone (0.7), mud (0.3), rubber (0.9)
   - Spin affects bounce angle (forward spin = farther roll)

4. **Friction:**
   - Reduces rolling speed after landing
   - Surface-dependent: grass (medium), stone (low), mud (high), ice (minimal)
   - Object eventually comes to rest

### Terrain & Obstacles

#### Terrain Variations
- **Flat Plains:** Tutorial area, consistent physics
- **Hills:** Upward slopes slow movement, downward accelerates
- **Valleys:** Can trap objects or create mega-bounce opportunities
- **Mixed Surfaces:** Strategic placement of grass/stone/mud

#### Interactive Obstacles
1. **Boost Pads:** Launch object upward/forward when hit (glowing circular zones)
2. **Trampolines:** Super bounce with 1.5x elasticity
3. **Fans:** Push objects horizontally (wind tunnels)
4. **Breakable Barriers:** Wooden crates that shatter on impact (slight speed loss)
5. **Solid Barriers:** Rocks and walls that stop or redirect momentum

#### Hazards
- **Mud Pits:** Significantly reduce distance and stop rolling
- **Water Zones:** Instant stop (splash effect, minor penalty)
- **Spike Fields:** Don't stop object but reduce score (visual effect only)

### Scoring System

#### Distance-Based Scoring
```
Base Points = Distance in meters × 10
Example: 150 meters = 1,500 points
```

#### Bonus Multipliers
- **Perfect Launch (90-100% power, optimal angle):** +50% points
- **Wind Master (throw against strong wind):** +25% points
- **Multi-Bounce (5+ bounces):** +10% per bounce over 5
- **Speed Demon (maintain >50% speed for 5+ seconds):** +30% points
- **Height Achievement (peak >50 meters):** +20% points

#### Target Zones (if present in level)
- **Bullseye:** 5,000 bonus points
- **Inner Ring:** 2,500 bonus points
- **Outer Ring:** 1,000 bonus points
- **Near Miss (within 5m):** 250 bonus points

#### Combo System
Consecutive achievements in a single throw stack multiplicatively:
```
Example combo:
- Perfect Launch (1.5x)
- Multi-Bounce (1.3x)
- Height Achievement (1.2x)
Total multiplier: 1.5 × 1.3 × 1.2 = 2.34x
```

---

## 4. Game Loop

### Core Loop Diagram
```
┌──────────────────────────────────────────────────┐
│                                                  │
│  AIM → THROW → WATCH → SCORE → IMPROVE → RETRY  │
│   ↑                                          │   │
│   └──────────────────────────────────────────┘   │
└──────────────────────────────────────────────────┘
```

### Detailed Loop Breakdown

#### Phase 1: AIM (5-10 seconds)
- Player observes wind conditions
- Adjusts power and angle
- Visualizes predicted trajectory
- Considers terrain ahead

#### Phase 2: THROW (0.5 seconds)
- Release triggers launch animation
- Satisfying "whoosh" sound effect
- Camera begins following projectile
- Launch effects (dust cloud, stretching animation)

#### Phase 3: WATCH (3-15 seconds)
- Camera smoothly follows object through air and ground
- Particle effects for bounces, surface interactions
- Dynamic sound effects (wind, bounces, collisions)
- Real-time distance counter updates
- Celebration effects for milestones (100m, 200m, etc.)

#### Phase 4: SCORE (2-3 seconds)
- Object comes to rest
- Final distance announced with flourish
- Bonus points tallied with visual counters
- Comparison to previous best (new record celebration)
- Achievements popup if earned

#### Phase 5: IMPROVE (5-30 seconds, optional)
- Review flight replay (optional toggle)
- Check available upgrades
- Spend earned currency on power-ups
- Switch characters/objects if unlocked
- View tips based on performance

#### Phase 6: RETRY (immediate)
- Prominent "THROW AGAIN" button
- Quick restart (no loading, instant reset)
- Optional: Skip to Phase 1 automatically after 3 seconds

### Session Flow
```
Game Start
    ↓
Tutorial (first-time players only, ~30 seconds)
    ↓
Main Menu → Quick Play / Challenges / Upgrades
    ↓
Enter Core Loop (repeats 5-20 times per session)
    ↓
Achievement Unlocked / Level Up (intermittent)
    ↓
Continue or Exit
    ↓
High Score Summary & Share Screen
```

---

## 5. Progression & Replayability

### Unlockable Characters
Players start with the classic Garden Gnome and unlock new characters through achievements:

1. **Garden Gnome** (Starter)
   - Balanced stats
   - No special abilities

2. **Rubber Duck** (Unlock: Reach 100m)
   - Higher bounce coefficient (0.8 vs 0.6)
   - Lower max distance potential

3. **Bowling Ball** (Unlock: Get 10 bounces in one throw)
   - Heavier, less affected by wind
   - Better rolling friction
   - Lower bounce

4. **Balloon Gnome** (Unlock: Reach height of 75m)
   - Floats longer in air
   - More affected by wind (can be advantageous)
   - Minimal bounce

5. **Rocket Gnome** (Unlock: Score 10,000 points)
   - Mid-air boost at apex (one-time rocket burst)
   - Flashy trail effects

6. **Beach Ball** (Unlock: Play 50 throws)
   - Extreme wind sensitivity
   - Super bounce
   - Unpredictable but fun

7. **Golden Gnome** (Unlock: Complete all achievements)
   - 2x point multiplier
   - Cosmetic prestige item

### Throwable Objects Customization
Purely cosmetic skins for each character (unlock via points):
- Different colors (500 points each)
- Patterns (stripes, polka dots, etc.) (1,000 points)
- Seasonal themes (holiday hats, costumes) (2,000 points)

### Power-Ups & Upgrades

#### Permanent Upgrades (purchased with earned points)
1. **Power Enhancement**
   - Tier 1: +5% max power (Cost: 2,000 points)
   - Tier 2: +10% max power (Cost: 5,000 points)
   - Tier 3: +15% max power (Cost: 10,000 points)

2. **Wind Resistance**
   - Tier 1: -25% wind effect (Cost: 2,000 points)
   - Tier 2: -50% wind effect (Cost: 5,000 points)
   - Tier 3: -75% wind effect (Cost: 10,000 points)

3. **Super Bounce**
   - Tier 1: +0.1 elasticity (Cost: 1,500 points)
   - Tier 2: +0.2 elasticity (Cost: 4,000 points)
   - Tier 3: +0.3 elasticity (Cost: 8,000 points)

4. **Friction Reduction**
   - Tier 1: Roll 20% farther (Cost: 1,500 points)
   - Tier 2: Roll 40% farther (Cost: 4,000 points)
   - Tier 3: Roll 60% farther (Cost: 8,000 points)

5. **Trajectory Helper**
   - Tier 1: Show 4 seconds of path (Cost: 1,000 points)
   - Tier 2: Show 6 seconds of path (Cost: 3,000 points)
   - Tier 3: Show full predicted path (Cost: 6,000 points)

#### Single-Use Power-Ups (3 charges each, replenish daily)
- **Calm Winds:** Reduces wind to 0 for one throw
- **Mega Launch:** 1.5x power for one throw
- **Lucky Bounce:** Optimal bounce angles guaranteed
- **Slow Motion:** Watch flight in slow-mo (no gameplay effect, pure spectacle)

### Achievements System

#### Distance Achievements
- First Flight: Reach 50m
- Century Club: Reach 100m
- Long Shot: Reach 200m
- Legendary Throw: Reach 300m
- Impossible Distance: Reach 500m

#### Technique Achievements
- Bounce Master: Get 15 bounces in single throw
- Against All Odds: Score 5,000+ points while wind >25%
- Perfect Form: Get 10 Perfect Launch bonuses
- Sky High: Reach peak altitude of 100m
- Speed Racer: Maintain 80% max speed for 10 seconds

#### Consistency Achievements
- Warming Up: Complete 10 throws
- Dedicated Player: Complete 100 throws
- Obsessed: Complete 1,000 throws
- Daily Visitor: Play 7 days in a row
- Weekly Warrior: Play 30 days in a row

#### Exploration Achievements
- Character Collector: Unlock all characters
- Fashion Forward: Unlock 10 cosmetic skins
- Fully Upgraded: Max out one upgrade tree
- Complete Mastery: Max out all upgrades

#### Score Achievements
- Point Maker: Score 5,000 in one throw
- High Roller: Score 15,000 in one throw
- Score Legend: Score 30,000 in one throw
- Combo King: Achieve 3x multiplier
- Combo God: Achieve 5x multiplier

### High Score System
- **Personal Best:** Lifetime highest distance and score
- **Daily Best:** Resets every 24 hours
- **Weekly Best:** Resets every Monday
- **Global Leaderboard:** Top 100 players worldwide (optional, requires consent)
- **Friend Leaderboard:** Compare with connected friends (optional)

### Daily Challenges (Optional Feature)
- Specific challenge each day (e.g., "Reach 150m with Rubber Duck")
- Bonus reward for completion (2x points, exclusive cosmetic)
- Adds variety and reason to return daily

---

## 6. Visual & Audio Style

### Art Direction

#### Overall Aesthetic
- **Inspiration:** Google Doodle art style, Monument Valley, Alto's Adventure
- **Mood:** Whimsical, playful, accessible, non-threatening
- **Color Palette:** Bright but not overwhelming, pastel-leaning
- **Detail Level:** Simple, clean, readable at all screen sizes

#### Visual Style Guide
```
Primary Colors:
- Sky Blue: #87CEEB
- Grass Green: #7EC850
- Warm Yellow: #FFD93D
- Soft Red: #FF6B6B

Secondary Colors:
- Cloud White: #F0F0F0
- Earth Brown: #8B7355
- Stone Gray: #A8A8A8

UI Colors:
- Background: #FAFAFA
- Text: #333333
- Accent: #FF6B6B
- Success: #7EC850
```

#### Character Design
- **Gnomes:** Round, friendly faces with simple dot eyes
- **Proportions:** Slightly exaggerated (big heads, small bodies)
- **Animation:** Squash and stretch principles for impact and launch
- **Expressions:** Determined while launching, surprised/dizzy while flying

#### Environment Design
- **Terrain:** Gently rolling hills with clear surface differentiation
- **Backgrounds:** Parallax layers (distant mountains, mid clouds, foreground grass)
- **Obstacles:** Clear visual language (wood = breakable, stone = solid, glowing = interactive)
- **Sky:** Gradient from light blue (horizon) to deeper blue (top), with occasional clouds

#### Animation Principles

**Launch Sequence:**
1. Anticipation: Character squashes down in launcher (0.2s)
2. Action: Rapid stretch toward launch direction (0.1s)
3. Release: Springs forward with exaggerated velocity lines (0.2s)
4. Follow-through: Launcher wobbles back to position (0.3s)

**Flight Animation:**
- Character rotates based on velocity vector
- Facial expression changes based on speed/height
- Trail effect (subtle motion blur or dotted line)
- Squash slightly when moving fast horizontally

**Bounce Animation:**
- Squash on impact (compression)
- Stretch on rebound (elongation)
- Dust/grass particle burst at impact point
- Sound effect intensity based on bounce force

**Landing Animation:**
- Final bounce settles with diminishing squash
- Character stands/poses when fully stopped
- Celebratory pose if distance record broken

### UI/UX Design

#### Main Menu
```
┌─────────────────────────────────────┐
│         GNOME THROW                 │
│      [Cute gnome illustration]      │
│                                     │
│     ╔═══════════════════╗          │
│     ║   QUICK PLAY      ║          │
│     ╚═══════════════════╝          │
│                                     │
│     [ UPGRADES ]  [ ACHIEVEMENTS ]  │
│                                     │
│     [ SETTINGS ]  [ ? HELP ]        │
│                                     │
│  High Score: 15,234  | Best: 287m  │
└─────────────────────────────────────┘
```

#### In-Game HUD (Minimal)
```
Top Left:                    Top Right:
┌─────────────┐             ┌──────────┐
│ Wind: →→ 25%│             │  SCORE   │
└─────────────┘             │  12,450  │
                            └──────────┘

Center Bottom:
┌────────────────────┐
│ Power: [========  ] 85% │
│ Angle: 45°              │
└────────────────────┘
```

#### Results Screen
```
┌─────────────────────────────────────┐
│                                     │
│         ★ NEW RECORD! ★             │
│                                     │
│         Distance: 234m              │
│         Score: 18,750               │
│                                     │
│  Bonuses:                           │
│  ✓ Perfect Launch     +50%          │
│  ✓ Multi-Bounce       +30%          │
│                                     │
│    Previous Best: 198m              │
│                                     │
│   ╔═══════════════════╗            │
│   ║   THROW AGAIN     ║            │
│   ╚═══════════════════╝            │
│                                     │
│   [ SHARE ]    [ MENU ]             │
└─────────────────────────────────────┘
```

### Audio Design

#### Sound Effects (SFX)

**Launch Phase:**
- Click/tap on launcher: Soft "click" (feedback)
- Dragging power: Subtle "stretch" sound (rubber band tension)
- Release: "WHOOSH" with pitch based on power (louder = more power)
- Launcher recoil: "SPROING" (comedic spring sound)

**Flight Phase:**
- Wind whoosh: Continuous ambient sound, volume based on speed
- Height milestone: Ascending chime for each 50m altitude
- Distance milestone: Bell ding for each 50m traveled

**Impact Phase:**
- Bounce: "BOING" with pitch variation based on force
  - Grass: Softer, muted bounce
  - Stone: Higher pitched, sharper
  - Rubber: Exaggerated cartoon bounce
- Destruction: Wood breaking "CRACK" when hitting breakable barriers
- Water splash: "SPLOOSH" if hitting water zone
- Final landing: Gentle thud + settle sound

**UI Sounds:**
- Button press: Satisfying "pop"
- Achievement unlock: Triumphant chime (3-note melody)
- Upgrade purchased: "cha-ching" register sound
- New record: Fanfare (5-second celebratory jingle)
- Menu navigation: Soft "tick" sounds

#### Music

**Menu Music:**
- Upbeat, cheerful loop (60-90 BPM)
- Instrumentation: Ukulele, glockenspiel, light percussion
- Mood: Welcoming, non-intrusive
- 30-60 second loop without obvious seam

**Gameplay Music (Optional):**
- Calm, ambient background track
- Doesn't interfere with SFX clarity
- Slightly builds in energy as distance increases
- Optional: Dynamic music that swells during long flights

**Audio Settings:**
- Master volume slider (0-100%)
- SFX volume slider (0-100%)
- Music volume slider (0-100%)
- Mute all toggle (quick silence)

### Accessibility Considerations

**Visual:**
- High contrast mode option
- Colorblind-friendly palette alternatives (deuteranopia, protanopia, tritanopia)
- Scalable UI elements (125%, 150%, 200% zoom options)
- Clear iconography with text labels (not icon-only buttons)

**Audio:**
- Visual indicators supplement all audio cues
- Closed captions for any voice/narration (if added)
- Screen reader support for menus and scores

**Motor:**
- Adjustable throw timing (allow longer holds before fatigue)
- Option for tap-based power instead of hold-drag
- Large touch targets (minimum 44x44px)
- Keyboard controls for desktop (spacebar to launch, arrow keys for aim)

---

## 7. Controls & UX

### Desktop Controls (Mouse + Keyboard)

#### Primary Input: Mouse
```
Launch Sequence:
1. Click anywhere on launcher or game area
2. Hold mouse button and drag backward (increases power)
3. Move mouse up/down while holding (adjusts angle)
4. Release mouse button (launches object)

Visual Feedback:
- Cursor changes to crosshair when over launcher
- Drag creates visible "rubber band" connection from launcher to cursor
- Trajectory prediction updates in real-time
- Power meter and angle indicator update during drag
```

#### Alternative: Keyboard
```
Spacebar: Start throw sequence
Arrow Keys (while holding space):
  - Up/Down: Adjust angle (±1° per press, ±5° if held)
  - Left/Right: Decrease/increase power (±1% per press, ±5% if held)
Spacebar release: Launch

F: Toggle fullscreen
M: Mute/unmute audio
R: Quick restart throw
ESC: Pause/menu
```

### Mobile Controls (Touch)

#### Primary Input: Touch Gestures
```
Single Touch Launch:
1. Touch launcher area
2. Drag finger down and back (increases power)
3. Drag up/down (adjusts angle)
4. Release finger (launches)

Alternative: Tap Mode
1. Tap launcher once to start
2. Power bar fills automatically (stop with second tap)
3. Angle selector appears (drag or tap to set)
4. Confirm button launches

Haptic Feedback:
- Light haptic on initial touch
- Medium haptic at 50% power
- Strong haptic at 100% power
- Success haptic on launch
- Impact haptic on landing
```

#### Gesture Controls
```
Pinch: Zoom camera (if enabled)
Swipe up: Show menu overlay
Swipe down: Dismiss overlays
Two-finger tap: Quick restart
```

### Control Settings & Customization

#### Sensitivity Options
- **Mouse Sensitivity:** 0.5x to 2.0x (affects drag-to-power ratio)
- **Touch Sensitivity:** 0.5x to 2.0x
- **Angle Snap:** On/Off (snaps to 5° increments for precision)
- **Invert Y-Axis:** On/Off (for angle control)

#### Control Schemes
1. **Classic:** Drag-back for power (default)
2. **Golf:** Drag-forward like golf swing
3. **Slingshot:** Drag opposite direction from intended throw
4. **Auto-Power:** Tap to set angle, power fills automatically

### Visual Indicators & Feedback

#### Pre-Launch Indicators
```
Power Meter:
┌─────────────────────┐
│ ▓▓▓▓▓▓▓▓▓░░░░░░░░░ │ 50%
└─────────────────────┘

Angle Display:
     ↗ 45°

Wind Indicator:
  ←── 15%  [Swaying grass/flag animation]

Trajectory Preview:
  Dotted arc showing predicted path
  - Green: Optimal
  - Yellow: Good
  - Red: Poor (based on angle/power combo)
```

#### During Flight Feedback
- Camera smoothly follows object (lerp camera position)
- Distance counter updates in real-time (top center)
- Speed lines when moving fast (>70% max velocity)
- Screen shake on hard impacts (subtle, 2-3 pixels)
- Slow-motion effect for final 2 seconds before landing

#### Post-Launch Feedback
- Results panel slides in from top (0.3s animation)
- Score numbers count up rapidly (satisfying visual)
- Achievement banners drop from top if earned
- Confetti/particle effects for new records
- High score comparison (beat by +X meters)

### Tutorial & Onboarding

#### First-Time User Experience (FTUE)

**Step 1: Welcome (5 seconds)**
```
┌─────────────────────────────────────┐
│                                     │
│      Welcome to GNOME THROW!        │
│                                     │
│   Let's learn how to play!          │
│                                     │
│        [ TAP TO START ]             │
│                                     │
└─────────────────────────────────────┘
```

**Step 2: Power Tutorial (15 seconds)**
- Highlight launcher with pulsing glow
- Text: "Drag backward to build power"
- Force user to drag to at least 50% power
- Visual "GOOD!" confirmation when threshold met
- Auto-launch or prompt to release

**Step 3: Watch Flight (10 seconds)**
- Let physics play out naturally
- Minimal UI distraction
- Distance counter shown
- Land anywhere (no fail state)

**Step 4: Angle Tutorial (15 seconds)**
- Reset scene
- Text: "Drag up and down to change angle"
- Highlight angle indicator
- Suggest optimal angle (45°) with green indicator
- Launch when user sets angle between 40-50°

**Step 5: Score Explanation (10 seconds)**
- Show results screen
- Briefly explain: "Distance = Points"
- Mention bonuses exist
- "You're ready! Let's play!"

**Step 6: Free Play**
- Remove tutorial overlays
- Show all UI elements
- Player has full control
- Subtle tooltips for first upgrade, first achievement, etc.

#### Tooltips & Help
- Hovering/tapping "?" icons shows context help
- First-time seeing an upgrade/power-up shows explanation
- Tips displayed during loading (if any): "Try 45° for maximum distance!"
- Help menu accessible from settings with full rules

### User Flow Examples

#### Quick Play Session (Mobile)
```
1. User opens game on phone (2 seconds load)
2. Taps "QUICK PLAY" on menu (instant)
3. Taps launcher, drags to set power/angle (3 seconds)
4. Releases to throw
5. Watches flight (8 seconds)
6. Sees score (2 seconds)
7. Taps "THROW AGAIN" (instant retry)
8. Steps 3-7 repeat 5-10 times
9. Exits game or goes to upgrades
```

#### Upgrade Session (Desktop)
```
1. User clicks "UPGRADES" from menu
2. Sees available upgrades with costs
3. Hovers over upgrade for tooltip details
4. Clicks "PURCHASE" if enough points
5. Confirmation animation plays
6. Points deducted, upgrade applied
7. Visual indicator shows active upgrade
8. Returns to game with improved stats
```

---

## 8. Technical Requirements

### Platform & Browser Support

#### Supported Browsers (Latest 2 Versions)
- **Chrome/Chromium:** 90+ (primary development target)
- **Firefox:** 88+
- **Safari:** 14+ (iOS and macOS)
- **Edge:** 90+
- **Samsung Internet:** 14+
- **Opera:** 75+

#### Device Support
- **Desktop:** Windows 10+, macOS 10.14+, Linux (Ubuntu 20.04+)
- **Mobile:** iOS 13+, Android 8.0+
- **Screen Sizes:** 320x568 (iPhone SE) to 2560x1440 (desktop)
- **Input Methods:** Mouse, touchscreen, keyboard

### Technology Stack

#### Core Technologies
```
Frontend:
- HTML5 (semantic markup)
- CSS3 (Flexbox/Grid for layout, animations)
- JavaScript (ES6+, no transpilation required for target browsers)

Rendering:
- HTML5 Canvas API (2D context)
  OR
- WebGL (if advanced effects needed, with Canvas fallback)

Physics:
- Custom lightweight physics engine (projectile motion, collision)
  OR
- Matter.js (23kb gzipped) for robust physics
```

#### Framework Decision: Vanilla JS vs. Framework
**Recommendation: Vanilla JavaScript**
- Faster load times (no framework overhead)
- Simpler for small scope project
- Direct Canvas manipulation
- Easier for junior developers to understand

**Alternative: Phaser 3** (if team prefers framework)
- Built-in physics, scene management, asset loading
- Larger bundle size (~700kb minified)
- Faster development for game-specific features

#### File Structure
```
gnome-throw/
├── index.html              # Entry point
├── css/
│   ├── main.css           # Global styles
│   └── responsive.css     # Media queries
├── js/
│   ├── main.js            # Game initialization
│   ├── game.js            # Core game loop
│   ├── physics.js         # Physics calculations
│   ├── input.js           # Mouse/touch handlers
│   ├── renderer.js        # Canvas drawing
│   ├── audio.js           # Sound management
│   ├── ui.js              # UI components
│   └── storage.js         # LocalStorage handling
├── assets/
│   ├── images/            # PNG/SVG sprites
│   ├── sounds/            # MP3/OGG audio files
│   └── fonts/             # Web fonts (if needed)
└── data/
    └── config.json        # Game constants, levels
```

### Performance Requirements

#### Load Time Targets
- **First Contentful Paint (FCP):** <1.5 seconds
- **Time to Interactive (TTI):** <3 seconds on 3G connection
- **Total Bundle Size:** <500kb (uncompressed), <150kb (gzipped)
- **Asset Lazy Loading:** Non-essential assets load after TTI

#### Runtime Performance
- **Frame Rate:** Constant 60 FPS (16.67ms per frame)
- **Input Latency:** <16ms from touch/click to visual feedback
- **Animation Smoothness:** No dropped frames during throw sequence
- **Memory Usage:** <50MB RAM (mobile), <100MB (desktop)

#### Optimization Strategies
1. **Asset Optimization:**
   - Sprite sheets instead of individual images
   - Compressed audio (MP3 for music, OGG for SFX)
   - SVG for UI elements (scalable, small file size)
   - Image compression (TinyPNG, ImageOptim)

2. **Code Optimization:**
   - Minify JS/CSS in production
   - Tree-shake unused code
   - Use requestAnimationFrame for game loop
   - Object pooling for particles (reuse instead of create/destroy)

3. **Rendering Optimization:**
   - Only redraw changed canvas regions (dirty rectangles)
   - Limit particle count based on device performance
   - Use CSS transforms (GPU-accelerated) for UI animations
   - Reduce canvas resolution on low-end devices (scale up)

4. **Network Optimization:**
   - Enable gzip/brotli compression on server
   - Cache static assets (1 year expiry)
   - Use CDN for asset delivery
   - Preload critical resources (`<link rel="preload">`)

### Data Storage & Persistence

#### LocalStorage Schema
```javascript
{
  "playerData": {
    "totalThrows": 1234,
    "highScore": 18750,
    "longestDistance": 287,
    "totalPoints": 456789,
    "unlockedCharacters": ["gnome", "duck", "ball"],
    "upgrades": {
      "power": 2,
      "wind": 1,
      "bounce": 3,
      "friction": 2,
      "trajectory": 2
    },
    "achievements": [
      {"id": "first_100", "unlocked": true, "date": "2025-12-01"},
      {"id": "bounce_master", "unlocked": false}
    ],
    "settings": {
      "musicVolume": 70,
      "sfxVolume": 85,
      "sensitivity": 1.0,
      "colorblindMode": false
    },
    "statistics": {
      "totalBounces": 5678,
      "totalAirTime": 12345,
      "favoriteCharacter": "duck"
    }
  },
  "gameVersion": "1.0.0",
  "lastPlayed": "2025-12-19T10:30:00Z"
}
```

#### Storage Constraints
- **LocalStorage Limit:** 5-10MB (browser dependent)
- **Estimated Usage:** <100KB for all player data
- **Fallback:** SessionStorage if LocalStorage unavailable
- **Sync:** None required (no cloud save in v1.0)

### Security & Privacy

#### Data Privacy
- **No Personal Data Collection:** Zero PII stored or transmitted
- **No Cookies:** All data in LocalStorage (user-controlled)
- **No Analytics (v1.0):** Optional in future with explicit consent
- **No External Requests:** Fully offline-capable after initial load

#### Content Security Policy (CSP)
```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'self';
               script-src 'self';
               style-src 'self' 'unsafe-inline';
               img-src 'self' data:;
               font-src 'self';
               connect-src 'none';">
```

### Deployment & Hosting

#### Hosting Requirements
- **Static File Hosting:** Any CDN or web server (GitHub Pages, Netlify, Vercel)
- **HTTPS:** Required (for PWA features and modern browser APIs)
- **Bandwidth:** Minimal (~150KB initial load × user count)
- **Server-Side Logic:** None required

#### PWA Features (Optional)
```json
// manifest.json
{
  "name": "Gnome Throw",
  "short_name": "Gnome Throw",
  "description": "Physics-based throwing game",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#87CEEB",
  "theme_color": "#FFD93D",
  "icons": [
    {"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"}
  ]
}
```

#### Browser Compatibility Testing
- **Automated:** BrowserStack or Sauce Labs (cross-browser testing)
- **Manual:** Test on physical iOS/Android devices
- **Graceful Degradation:** Fallbacks for missing features
  - No Canvas support → Static image with link to update browser
  - No audio support → Visual-only feedback
  - Older JS → Polyfills for missing APIs (Map, Set, etc.)

---

## 9. Performance & Accessibility

### Performance Optimization

#### Device Tier System
Automatically detect device capabilities and adjust settings:

**High-End Devices** (Desktop, iPhone 12+, Samsung S20+)
- Full 60 FPS
- Maximum particle effects (100+ particles)
- High-resolution textures
- Full trajectory preview
- Advanced audio (positional sound, reverb)

**Mid-Range Devices** (iPad, iPhone 8-11, mid-range Android)
- 60 FPS target, 45 FPS acceptable
- Medium particle effects (50 particles)
- Standard textures
- 4-second trajectory preview
- Standard audio

**Low-End Devices** (Older smartphones, budget Android)
- 30 FPS acceptable
- Minimal particles (20 particles)
- Reduced texture resolution (0.5x scale)
- 2-second trajectory preview
- Essential audio only

#### Detection Method
```javascript
// Pseudo-code for device tier detection
function detectDeviceTier() {
  const cores = navigator.hardwareConcurrency || 2;
  const memory = navigator.deviceMemory || 2; // GB
  const isMobile = /Mobi|Android/i.test(navigator.userAgent);

  if (cores >= 4 && memory >= 4 && !isMobile) return 'high';
  if (cores >= 2 && memory >= 2) return 'mid';
  return 'low';
}
```

#### Progressive Enhancement
- Core gameplay works on all devices
- Visual polish scales with device capability
- "Reduce Effects" toggle in settings for manual override

### Accessibility Features

#### WCAG 2.1 Level AA Compliance

**Visual Accessibility:**
1. **Color Contrast Ratios**
   - Text on backgrounds: Minimum 4.5:1 (normal text), 3:1 (large text)
   - UI elements: Minimum 3:1 against background
   - Critical indicators (wind, power): 7:1 (Level AAA)

2. **Colorblind Modes**
   - **Deuteranopia (Green-Blind):** Replace green with blue
   - **Protanopia (Red-Blind):** Replace red with orange/yellow
   - **Tritanopia (Blue-Blind):** Replace blue with teal
   - Use patterns/symbols in addition to color (e.g., wind = arrow + color)

3. **Visual Indicators for Audio**
   - Sound effects show visual ripples/flashes
   - Music beat shows subtle screen pulse (optional)
   - Achievement unlocks have both sound AND banner

4. **Scalable UI**
   - Support browser zoom up to 200% without breaking layout
   - Font size options: Small (12px), Medium (16px), Large (20px)
   - Touch targets minimum 44×44 pixels (Apple guidelines)

**Motor Accessibility:**
1. **Alternative Control Schemes**
   - One-handed mode (power auto-fills, tap to stop)
   - Switch access (step-through controls with single button)
   - Reduce Motion mode (minimal animations)

2. **Timing Flexibility**
   - No time pressure during aiming phase
   - Power can be held indefinitely
   - Pause game at any time

3. **Keyboard Navigation**
   - All menus navigable with Tab/Arrow keys
   - Enter/Space to activate buttons
   - Escape to close modals/return to menu
   - Focus indicators clearly visible (2px outline)

**Cognitive Accessibility:**
1. **Clear Feedback**
   - Every action has immediate visual/audio response
   - Simple, jargon-free language
   - Icons accompanied by text labels
   - Consistent UI patterns throughout

2. **Difficulty Options**
   - "Casual Mode" with reduced wind, no hazards
   - "Practice Mode" with no score tracking
   - Hints toggle (shows optimal angle for distance)

3. **Error Prevention**
   - Confirm before spending points on upgrades
   - Clear undo option for settings changes
   - No punishing fail states

**Auditory Accessibility:**
1. **Visual Alternatives**
   - All sound effects have visual equivalents
   - Subtitles for any voice/narration (if added in future)
   - Visual rhythm indicators if music has gameplay relevance

2. **Audio Customization**
   - Independent volume controls (music, SFX, UI sounds)
   - Mono audio option (for single-ear users)
   - Enhanced visual mode (extra screen shake, particles)

#### Screen Reader Support

**Semantic HTML:**
```html
<main role="main" aria-label="Game canvas">
  <canvas id="game" aria-live="polite" aria-atomic="true">
    <!-- Fallback content for screen readers -->
    <p>Gnome Throw Game: Use controls to aim and throw.</p>
    <div id="sr-announcements" aria-live="assertive"></div>
  </canvas>
</main>

<div role="region" aria-label="Game controls">
  <button aria-label="Throw gnome with current power and angle">
    Throw
  </button>
</div>
```

**Live Region Updates:**
```javascript
// Announce important events to screen readers
announceToSR("Throw complete. Distance: 234 meters. Score: 18,750 points. New personal record!");
announceToSR("Wind changed to 15% from the right.");
announceToSR("Achievement unlocked: Century Club");
```

**Navigation Landmarks:**
- Main game area: `<main>`
- Controls: `<nav role="navigation">`
- Results/stats: `<aside>`
- Settings: `<dialog>` element

#### Testing Checklist
- [ ] Keyboard-only navigation works
- [ ] Screen reader announces all critical information
- [ ] Game playable with colorblind modes
- [ ] Playable with sound off
- [ ] Playable at 200% zoom
- [ ] Touch targets minimum 44×44px
- [ ] Color contrast ratios meet WCAG AA
- [ ] Motion can be reduced/disabled
- [ ] No flashing content >3Hz (seizure safety)

### Battery & Resource Efficiency

**Mobile Battery Optimization:**
- Reduce frame rate when tab backgrounded (30 FPS or pause)
- Pause audio processing when muted
- Use CSS animations for UI (hardware accelerated) instead of Canvas
- Debounce touch events (every 16ms, not every 1ms)

**Network Efficiency:**
- All assets cached aggressively (no re-downloads)
- Manifest file enables offline play (Service Worker)
- No background network requests

**Memory Management:**
- Clear object pools between sessions
- Remove event listeners when not needed
- Limit localStorage writes (batch updates)
- Garbage collection friendly (avoid constant object creation)

---

## 10. Monetization (Optional)

### Philosophy: Player-First, No Pay-to-Win

**Core Principles:**
1. Full game accessible without spending money
2. No gameplay advantage from purchases
3. Cosmetic-only monetization
4. No intrusive ads or paywalls
5. Respect player time and experience

### Monetization Options (If Implemented)

#### Option A: None (Recommended for v1.0)
- Purely passion project / portfolio piece
- No monetization mechanics
- Focus on player experience and virality
- Potential for sponsorship or acquisition later

#### Option B: Cosmetic Microtransactions
**Premium Skins (Optional Purchase):**
- Priced at $0.99 - $2.99 each
- Examples:
  - "Galaxy Gnome" (sparkly space theme)
  - "Pirate Gnome" (eye patch, hat)
  - "Robot Gnome" (metallic, LED eyes)
  - Seasonal packs (Halloween, Winter, Summer)

**Premium Trails:**
- $0.99 for special flight trail effects
  - Rainbow trail
  - Fireworks trail
  - Hearts trail
  - Lightning trail

**Supporter Pack ($4.99):**
- Includes:
  - 5 premium skins
  - 3 premium trails
  - "Golden Supporter Badge" on profile
  - Thank you message from developer
  - Support continued development

#### Option C: Ethical Ads (Banner Only)
- Small banner ad at bottom of menu screen (NOT during gameplay)
- Never auto-play video ads
- Never interrupt gameplay
- Option to remove ads with one-time $2.99 purchase
- 100% optional "watch ad for 2x points" after throw (player initiated)

#### Option D: Tip Jar / Donation
- "Buy Me a Coffee" style button in settings
- Suggested amounts: $1, $3, $5, custom
- No in-game benefits
- Public thank you in credits
- Optional monthly leaderboard for supporters

### What NOT to Do (Anti-Patterns)

❌ **Energy/Lives System:** No limiting how many times players can throw
❌ **Pay-to-Advance:** No upgrades locked behind real money
❌ **Loot Boxes:** No randomized purchases (gambling mechanics)
❌ **Intrusive Ads:** No pop-ups, no forced video ads, no ads during gameplay
❌ **Premium Currency:** No "gems" or secondary currency to confuse pricing
❌ **FOMO Tactics:** No limited-time offers creating pressure
❌ **Nagging:** No repeated prompts to spend money

### Implementation Guidelines (If Monetizing)

1. **Transparency:**
   - Clear pricing in real currency (no obfuscation)
   - Exactly what you get shown before purchase
   - No hidden costs or subscriptions

2. **Parental Controls:**
   - No in-app purchases without OS-level confirmation
   - Clear "this costs real money" warnings
   - Support for parental control settings

3. **Refund Policy:**
   - Honor platform refund policies (Apple, Google)
   - Provide support email for issues
   - Restore purchases across devices

4. **Privacy:**
   - No selling user data
   - No tracking for ad targeting
   - COPPA compliant (if allowing under-13 users)

---

## 11. Success Metrics

### Key Performance Indicators (KPIs)

#### Engagement Metrics

**Primary Metrics:**
1. **Daily Active Users (DAU)**
   - Target: 10,000+ after 3 months
   - Measurement: Unique users who throw at least once per day

2. **Average Session Length**
   - Target: 8-12 minutes
   - Indicates: Game has right difficulty balance (not too easy/hard)
   - Measurement: Time from game launch to exit

3. **Session Frequency**
   - Target: 3+ sessions per week per active user
   - Indicates: Strong retention and replayability
   - Measurement: Sessions per unique user per week

**Secondary Metrics:**
1. **Throws per Session**
   - Target: 15-25 throws
   - Indicates: Engaging core loop ("one more try" factor)

2. **Retention Rates**
   - Day 1: 60%+ (users who return next day)
   - Day 7: 30%+ (weekly retention)
   - Day 30: 15%+ (monthly retention)

3. **Completion Rate**
   - Tutorial completion: 90%+
   - First upgrade purchased: 60%+
   - Unlock all characters: 10%+
   - Max out all upgrades: 2%+

#### Progression Metrics

**Unlock Progression:**
- Average time to unlock 2nd character: <15 minutes
- Average time to unlock all characters: 5-7 hours
- Percentage of players who unlock Golden Gnome: 5%

**Achievement Completion:**
- At least one achievement: 80%
- 50% of achievements: 25%
- All achievements: 1-3% (hardcore players)

**Upgrade Adoption:**
- Players who purchase at least one upgrade: 70%
- Average upgrade tier reached: 2.0 (out of 3)
- Most popular upgrade: Track via analytics

#### Behavioral Metrics

**Skill Progression:**
- Average distance in first 10 throws: 75m
- Average distance after 100 throws: 180m
- Average distance after 1000 throws: 250m
- Shows: Skill ceiling and learning curve effectiveness

**Social Sharing:**
- Share button clicks: Track percentage
- Social referral traffic: Measure incoming players
- User-generated content (screenshots, videos): Monitor mentions

**Drop-off Points:**
- Where do players stop playing?
  - Before first throw: <5% (tutorial issue)
  - After 1-5 throws: <20% (core loop issue)
  - After 10-20 throws: 30-40% (natural satiation)
- Identify: Pain points to improve

#### Technical Metrics

**Performance:**
- Average load time: <2 seconds
- Frame rate consistency: 95%+ sessions at 60 FPS
- Crash rate: <0.5%
- Error rate: <1% of sessions

**Platform Distribution:**
- Desktop vs. Mobile: Track split
- Browser distribution: Chrome, Safari, Firefox, etc.
- OS distribution: Windows, macOS, iOS, Android
- Screen sizes: Identify most common resolutions

### Data Collection Methods

#### Analytics Implementation (Optional, Privacy-First)
```javascript
// Pseudo-code for privacy-respecting analytics
trackEvent({
  event: "game_throw",
  properties: {
    distance: 234,
    score: 18750,
    character: "duck",
    session_number: 12
  },
  // NO personal identifiers
  // NO IP addresses stored
  // NO cross-site tracking
});
```

#### Events to Track (If Analytics Enabled)
- `game_start` (session start)
- `game_throw` (each throw with results)
- `upgrade_purchased` (which upgrade, current tier)
- `character_unlocked` (which character)
- `achievement_unlocked` (which achievement)
- `settings_changed` (what changed, anonymized)
- `share_clicked` (which platform)
- `game_end` (session end, duration, total throws)

#### A/B Testing Opportunities
- Tutorial flow variations
- UI layout alternatives
- Control scheme options
- Difficulty balance tweaks
- Achievement thresholds
- Upgrade costs

### Success Criteria

#### Launch Success (First Month)
- ✅ 50,000+ total players
- ✅ 4.0+ star rating (if on app stores)
- ✅ 30%+ Day-7 retention
- ✅ <2 second average load time
- ✅ <1% bug/crash rate
- ✅ Positive community sentiment (reviews, comments)

#### Long-Term Success (6 Months)
- ✅ 200,000+ total players
- ✅ 10,000+ DAU
- ✅ Featured on gaming blogs/sites
- ✅ Active community (Discord, Reddit, etc.)
- ✅ Consistent engagement (5+ sessions/week per active user)
- ✅ Organic growth (word-of-mouth referrals)

#### Qualitative Success Indicators
- Players share high scores on social media unprompted
- Fan art or game mods created
- Speedrun community emerges
- Requests for additional features/characters
- Positive sentiment in reviews ("addictive," "can't stop playing")

### Failure Indicators & Pivots

**Red Flags:**
- ⚠️ Day-1 retention <40%: Core loop not engaging
- ⚠️ Average session <3 minutes: Too shallow/boring
- ⚠️ Tutorial drop-off >20%: Tutorial too complex
- ⚠️ No users reaching upgrades: Progression unclear
- ⚠️ Negative reviews citing "unfair physics": Balance issues

**Potential Pivots:**
- Simplify tutorial if completion rate low
- Adjust physics if feedback indicates frustration
- Add more guidance if players seem lost
- Rebalance upgrade costs if no one purchasing
- Add more varied content if players get bored quickly

---

## 12. Open Questions & Future Features

### Open Questions (To Resolve During Development)

#### Gameplay Design
1. **Optimal Physics Constants:**
   - What gravity value feels best? (Realistic 9.8 vs. game-ified 7.0?)
   - Should bounce elasticity be higher for more spectacle?
   - How strong should wind be to challenge without frustrating?

2. **Progression Pacing:**
   - How many throws to unlock second character? (too fast = no achievement, too slow = grind)
   - Upgrade costs: linear or exponential scaling?
   - Should there be a "prestige" system for max-level players?

3. **Difficulty Curve:**
   - Should later levels introduce moving obstacles?
   - Extreme weather conditions (storms, tornados)?
   - Reverse goal: shortest throw to hit close target?

4. **Scoring Philosophy:**
   - Pure distance vs. trick-based (bounces, style points)?
   - Leaderboard: separate per character or combined?
   - Should perfect technique give exponentially more points?

#### Technical Decisions
1. **Canvas vs. WebGL:**
   - Canvas simpler but less performant for particles
   - WebGL overkill for 2D but enables cool effects
   - Performance testing needed

2. **Physics Engine:**
   - Custom lightweight (~5KB) but limited features
   - Matter.js (~23KB) robust but heavier
   - Build custom and optimize, or ship faster with library?

3. **Audio Format:**
   - MP3 (universal support) vs. OGG (better compression)
   - Ship both for compatibility or MP3 only?
   - Web Audio API vs. HTML5 Audio element?

4. **Backend (Future):**
   - If adding global leaderboards, what backend? (Firebase, custom Node.js, serverless?)
   - Authentication: required or anonymous submissions?

#### Monetization & Distribution
1. **Monetization Timing:**
   - Launch with no monetization, add later?
   - Launch with cosmetics store?
   - Wait for user base before deciding?

2. **Platform Strategy:**
   - Web-first, then mobile app wrappers (Cordova/Capacitor)?
   - Submit to app stores or web-only?
   - Steam release for desktop? (Electron wrapper)

3. **Open Source:**
   - Release source code on GitHub for learning?
   - Keep proprietary for potential commercialization?
   - Open-source engine, keep assets proprietary?

---

### Future Feature Ideas

#### Short-Term Enhancements (v1.1 - v1.3)

**Daily Challenges:**
- Specific goal each day (e.g., "Reach 200m with Rubber Duck")
- Bonus rewards (2x points, exclusive cosmetic)
- Streaks: Play 7 days in a row for special achievement
- Community-wide challenges (all players contribute to goal)

**Replay System:**
- Save and review your best throws
- Slow-motion replay with camera controls
- Share replay as animated GIF or video
- "Ghost" mode: race against your own previous throw

**Weather Variations:**
- Sunny (normal), Windy (high wind), Rainy (reduced visibility), Stormy (chaotic wind)
- Each weather changes strategy and visual aesthetic
- Random weather each session or player-selectable

**Sound Packs:**
- Alternative sound effects (8-bit, sci-fi, orchestral)
- Unlockable through achievements
- Community submissions (curated)

#### Mid-Term Features (v2.0 - v3.0)

**Multiplayer Modes:**
1. **Async Turn-Based:**
   - Challenge friend: You throw, send them your score, they try to beat it
   - Winner gets bonus points
   - No real-time requirements

2. **Live Competitive (Simple):**
   - Two players throw simultaneously
   - Farthest distance wins round
   - Best of 3 or 5 rounds

3. **Relay Race:**
   - Each player throws, object continues from where last player landed
   - Team distance = sum of all throws
   - 2-4 players cooperative

**Level/Terrain Editor:**
- Players create custom obstacle courses
- Share with community via code/link
- Weekly featured user-created levels
- Leaderboards per custom level

**Tournaments:**
- Weekly/monthly competitions
- Limited number of throws (e.g., best of 10)
- Top 100 players get exclusive cosmetic
- Spectator mode for live tournaments

**Advanced Physics:**
- Spin control (slice/hook throws)
- Curved throws (magnus effect)
- Object deformation on hard impacts
- Breakable objects (gnome can shatter, respawns)

**Story/Adventure Mode:**
- Series of levels with specific goals
- Unlock characters through story progression
- Boss levels (hit moving target, escape avalanche, etc.)
- Narrative connecting levels (gnome's journey home)

#### Long-Term Moonshot Ideas (v4.0+)

**3D Graphics:**
- Full 3D environment (still 2D gameplay)
- Rotate camera for better viewing angle
- More immersive visuals while maintaining simple controls

**VR Mode:**
- Throw using VR controller motion
- Immersive first-person view
- Optional seated mode for accessibility

**Procedural Levels:**
- Infinite randomly generated terrain
- Increasing difficulty the farther you go
- Roguelike elements (random power-ups, obstacles)

**Seasonal Events:**
- Halloween: Spooky themed map, pumpkin character
- Winter: Snowy terrain, ice physics, snowman character
- Summer: Beach theme, surfboard character
- Special limited-time rewards

**User Profiles & Social:**
- Persistent profiles with stats, badges
- Friend system
- Clans/teams for group leaderboards
- In-game chat (moderated)

**Educational Mode:**
- Physics lessons built into game
- Visualize trajectory equations in real-time
- Classroom integration (teachers can assign challenges)
- STEM learning tool

**Mobile App Extras:**
- Push notifications for daily challenges
- Widgets showing current high score
- AR mode (throw in real-world environment)

**Crossover Collaborations:**
- Guest characters from other indie games
- Themed events with partners
- Easter eggs and references

---

### Community & Feedback Strategy

#### Gathering Player Feedback
- In-game feedback button (links to form)
- Community Discord server
- Reddit/forums monitoring
- User testing sessions (5-10 players, watch them play)
- A/B testing for controversial changes

#### Roadmap Transparency
- Public roadmap (Trello/GitHub Projects)
- Community voting on next features
- Developer blog/devlog updates
- Behind-the-scenes content

#### Iteration Philosophy
- Ship minimal viable product (MVP) first
- Rapid iteration based on real player data
- Don't add features "just because"
- Focus on depth over breadth
- "Kill your darlings" – cut features that don't work

---

## Appendix

### Glossary of Terms
- **Elasticity:** Bounciness coefficient (0 = no bounce, 1 = perfect bounce)
- **DAU:** Daily Active Users
- **FTUE:** First-Time User Experience (onboarding)
- **TTI:** Time to Interactive (performance metric)
- **PWA:** Progressive Web App
- **WCAG:** Web Content Accessibility Guidelines

### References & Inspiration
- **Google Garden Gnome Doodle (2009):** Original inspiration
- **Angry Birds:** Physics-based throwing mechanics
- **QWOP:** Simple controls, difficult mastery
- **Alto's Adventure:** Beautiful, minimalist aesthetic
- **Flappy Bird:** Addictive "one more try" loop
- **Slime Volleyball:** Simple physics, deep strategy

### Competitor Analysis
| Game | Platform | Strength | Weakness | Differentiation |
|------|----------|----------|----------|-----------------|
| Angry Birds | Mobile/Web | Brand recognition | Overly complex levels | Simpler, purer physics |
| Flight | Flash/Mobile | Upgrade progression | Outdated technology | Modern web tech |
| Burrito Bison | Web | Fun theme | Flash-dependent | HTML5, mobile-first |
| Learn to Fly | Web | Humor, progression | Older graphics | Doodle-style aesthetic |

### Version History
- **v1.0 (This Document):** Initial PRD draft, December 19, 2025
- Future versions will be tracked here

---

**Document Owner:** Product Team
**Contributors:** Game Design, Engineering, Art
**Next Review Date:** January 15, 2026
**Status:** Awaiting stakeholder approval

---

_End of Product Requirements Document_
