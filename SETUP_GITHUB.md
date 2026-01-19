# Setting Up Your Double-Take Fork on GitHub

## Current Status

✅ Fork cloned from `skrashevich/double-take` (active fork)  
✅ Navigation clickability fix applied  
✅ Changes committed to `fix/navigation-clickability` branch  
⏳ Need to create GitHub repository and push

## Steps to Complete Setup

### 1. Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `double-take`
3. Description: "Fork of double-take with navigation clickability fix"
4. Set to **Public** (or Private if you prefer)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### 2. Update Git Remote

```bash
cd /home/markusla/hass-mcp-test/double-take-fork

# Set your fork as origin
git remote set-url origin https://github.com/markus-lassfolk/double-take.git

# Keep skrashevich fork as a remote for easy updates
git remote rename origin skrashevich
git remote add origin https://github.com/markus-lassfolk/double-take.git

# Verify remotes
git remote -v
```

### 3. Push Your Fix Branch

```bash
# Push the fix branch
git push -u origin fix/navigation-clickability

# Also push main branch
git checkout main
git push -u origin main
```

### 4. Create Pull Request (Optional)

If you want to contribute the fix back to skrashevich:

1. Go to https://github.com/skrashevich/double-take
2. Click "Pull requests" → "New pull request"
3. Base: `skrashevich/double-take:main`
4. Compare: `markus-lassfolk/double-take:fix/navigation-clickability`
5. Create pull request

## Building and Testing

### Build Docker Image

```bash
cd /home/markusla/hass-mcp-test/double-take-fork

# Install dependencies
cd frontend && npm install && cd ..

# Build (if you have the build setup)
# Or use the existing Docker build process
docker build -t markuslassfolk/double-take:latest .
```

### Test Locally

```bash
# Run the built image
docker run -p 3000:3000 markuslassfolk/double-take:latest
```

### Push to Container Registry

```bash
# Tag for GitHub Container Registry
docker tag markuslassfolk/double-take:latest ghcr.io/markus-lassfolk/double-take:latest

# Push to GHCR (requires GitHub token)
echo $GITHUB_TOKEN | docker login ghcr.io -u markus-lassfolk --password-stdin
docker push ghcr.io/markus-lassfolk/double-take:latest
```

## Updating Your Docker Compose

Once you have the image built and pushed, update your docker-compose:

```yaml
services:
  double-take:
    image: ghcr.io/markus-lassfolk/double-take:latest
    # or: markuslassfolk/double-take:latest
    # ... rest of your config
```

## Keeping Up to Date

To merge updates from the skrashevich fork:

```bash
git fetch skrashevich
git checkout main
git merge skrashevich/main
git push origin main
```

## Next Steps

1. ✅ Create GitHub repository
2. ✅ Push code
3. ⏳ Build and test Docker image
4. ⏳ Push to container registry
5. ⏳ Update docker-compose to use new image
6. ⏳ Test in production
