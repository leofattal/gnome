# Troubleshooting Guide

## Console Messages You Might See

### Normal Messages (Expected)
✅ `Debug mode: GnomeThrow object available in console` - This is normal when running on localhost
✅ `Initializing Gnome Throw...` - Game is starting up
✅ `Gnome Throw initialized successfully!` - Everything loaded correctly

### Error Messages

#### "Storage initialization failed"
**Cause:** Browser doesn't support LocalStorage or it's disabled
**Fix:**
- Check if you're in private/incognito mode
- Enable LocalStorage in browser settings
- Try a different browser

#### "Canvas element not found"
**Cause:** HTML not loaded correctly
**Fix:**
- Refresh the page
- Check that index.html is intact
- Clear browser cache

#### "Failed to load config"
**Cause:** config.json couldn't be fetched
**Fix:**
- Make sure you're running a local server (not file://)
- Check that `data/config.json` exists
- Verify server is running on correct port

## Common Issues

### Game Screen is Blank
1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Verify all JS files loaded (Network tab)
4. Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Controls Not Working
1. Make sure you're clicking on the canvas (game area)
2. Check if JavaScript is enabled
3. Try a different browser
4. Refresh the page

### Nothing Happens When I Drag
**Expected Behavior:**
- You should see a power meter at the bottom
- Angle indicator should update
- A dotted trajectory line should appear

**If not working:**
- Click "QUICK PLAY" first from main menu
- Wait for game to fully load
- Check console for errors

### Game Loads Then Freezes
1. Check browser console for JavaScript errors
2. Verify all files are present:
```bash
ls -R js/ css/ data/
```
3. Try clearing LocalStorage:
```javascript
localStorage.clear()
```
Then refresh

### High Score Not Saving
- Cookies/LocalStorage must be enabled
- Not in private browsing mode
- Check browser security settings

## Browser-Specific Issues

### Safari
- May show security warnings about localStorage
- Solution: Allow storage for the site

### Firefox
- May block some features in private mode
- Solution: Use normal browsing mode

### Chrome
- File:// protocol has restrictions
- Solution: Use a local server (python -m http.server)

## Debug Commands

Open browser console (F12) and try these:

### Check if modules loaded:
```javascript
console.log(typeof Storage, typeof Physics, typeof Game)
// Should all be "object"
```

### View player data:
```javascript
GnomeThrow.Storage.getData()
```

### Check game state:
```javascript
GnomeThrow.Game.getState()
```

### Test physics:
```javascript
GnomeThrow.Physics.generateWind(30)
```

### Reset all progress:
```javascript
GnomeThrow.Storage.reset()
```

### Force main menu:
```javascript
GnomeThrow.UI.showScreen('main-menu')
```

## Performance Issues

### Low FPS
1. Close other browser tabs
2. Disable browser extensions
3. Update graphics drivers
4. Lower particle count (edit config.json)

### Laggy Input
1. Check CPU usage
2. Reduce browser zoom level
3. Try different browser
4. Disable hardware acceleration in browser settings

## Still Having Issues?

1. **Check the Console**
   - Press F12 (Cmd+Option+I on Mac)
   - Look at Console tab
   - Red text = errors (copy and save)

2. **Verify Files**
   ```bash
   ls -la js/
   # Should see 8 .js files

   ls -la css/
   # Should see 2 .css files

   cat data/config.json | head
   # Should show valid JSON
   ```

3. **Test Server**
   ```bash
   curl http://localhost:8000/
   # Should return HTML
   ```

4. **Reset Everything**
   - Clear browser cache
   - Clear LocalStorage
   - Close and restart browser
   - Restart local server

## Known Limitations

- **No Internet Required** - Game is fully offline once loaded
- **Mobile Gestures** - Some phones may interfere with touch controls
- **Old Browsers** - Requires modern browser (2021+)
- **File Protocol** - Some features won't work with file:// URLs

## Quick Test

Run this in the browser console to test all systems:

```javascript
// System Test
console.log('Storage:', typeof Storage !== 'undefined' ? '✅' : '❌');
console.log('Audio:', typeof Audio !== 'undefined' ? '✅' : '❌');
console.log('Physics:', typeof Physics !== 'undefined' ? '✅' : '❌');
console.log('Renderer:', typeof Renderer !== 'undefined' ? '✅' : '❌');
console.log('Input:', typeof Input !== 'undefined' ? '✅' : '❌');
console.log('UI:', typeof UI !== 'undefined' ? '✅' : '❌');
console.log('Game:', typeof Game !== 'undefined' ? '✅' : '❌');
console.log('Canvas:', document.getElementById('game-canvas') ? '✅' : '❌');
```

All should show ✅. If any show ❌, that module failed to load.

## Contact

If you're still stuck:
1. Note which error messages you see
2. Note what browser/OS you're using
3. Note what you were trying to do when it broke
4. Check the README.md for more documentation

---

**Most issues are fixed by:**
1. Using a local server (not file://)
2. Clearing cache and refreshing
3. Using a modern browser
4. Enabling LocalStorage/JavaScript
