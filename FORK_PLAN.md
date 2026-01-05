# Double-Take Fork - Fix Plan

## Base Repository
This fork is based on [skrashevich/double-take](https://github.com/skrashevich/double-take), which is a more actively maintained fork of the original [jakowenko/double-take](https://github.com/jakowenko/double-take).

## Why This Fork?

The original repository (jakowenko) appears to be stale. The skrashevich fork has:
- ✅ More recent commits (last updated Nov 2023)
- ✅ 671 stars and active community
- ✅ Regular updates and bug fixes
- ✅ Still has the navigation clickability bug (which we're fixing)

## Issues to Fix

### 1. Navigation Clickability Issue (CRITICAL) ✅ FIXED
**Problem:** Navigation items (Matches, Train, Config) are not clickable due to CSS `pointer-events: none`.

**Root Cause:** The navigation element has `pointer-events: none` by default and only becomes clickable when JavaScript adds the `.show` class. If JavaScript fails to add this class (due to errors or timing issues), the navigation becomes unclickable.

**Fix Applied:**
- Changed `pointer-events: none` to `pointer-events: auto` by default
- Navigation is now always clickable, even if `.show` class is missing
- Visual opacity still controlled by `.show` class for smooth transitions

**Location:** `frontend/src/components/Toolbar.vue` lines 249-257

### 2. Future Improvements
- Better error handling
- Improved documentation
- Additional configuration validation

## Repository Setup

### Git Remotes
- `origin`: https://github.com/markus-lassfolk/double-take.git (our fork)
- `upstream`: https://github.com/jakowenko/double-take.git (original)
- `skrashevich`: https://github.com/skrashevich/double-take.git (active fork we're based on)

### Next Steps

1. **Create GitHub Repository**
   ```bash
   # Create new repo on GitHub: markus-lassfolk/double-take
   ```

2. **Update Git Remote**
   ```bash
   cd double-take-fork
   git remote set-url origin https://github.com/markus-lassfolk/double-take.git
   ```

3. **Commit and Push Fixes**
   ```bash
   git add frontend/src/components/Toolbar.vue
   git commit -m "Fix: Make navigation always clickable"
   git push origin fix/navigation-clickability
   ```

4. **Build and Test**
   ```bash
   npm install
   npm run build
   docker build -t double-take:latest .
   ```

## Docker Image Strategy

### Option 1: Use GitHub Container Registry
```bash
# Build and push to ghcr.io
docker build -t ghcr.io/markus-lassfolk/double-take:latest .
docker push ghcr.io/markus-lassfolk/double-take:latest
```

### Option 2: Use Docker Hub
```bash
# Build and push to Docker Hub
docker build -t markuslassfolk/double-take:latest .
docker push markuslassfolk/double-take:latest
```

## Maintenance Plan

1. **Keep Upstream Sync**
   - Periodically merge changes from skrashevich fork
   - Test compatibility with our fixes

2. **Versioning**
   - Use semantic versioning
   - Tag releases
   - Maintain CHANGELOG

3. **CI/CD**
   - Set up GitHub Actions for automated builds
   - Automated Docker image builds
   - Automated testing

## Testing Checklist

- [x] Navigation items are clickable
- [ ] All routes work correctly
- [ ] No console errors
- [ ] Docker image builds successfully
- [ ] Docker image runs correctly
- [ ] Integration with CompreFace works
- [ ] Integration with Frigate works
- [ ] MQTT integration works
