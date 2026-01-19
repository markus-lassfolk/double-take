# Double-Take Fork

This is a maintained fork of [skrashevich/double-take](https://github.com/skrashevich/double-take) with fixes and improvements.

## Why This Fork?

The original repository (jakowenko) appears to be stale. We're using the more active [skrashevich fork](https://github.com/skrashevich/double-take) as our base, which has:
- ✅ More recent commits and active maintenance
- ✅ 671 stars and active community
- ✅ Regular updates and bug fixes

This fork adds:
- ✅ **Navigation Clickability Fix** - Fixed issue where navigation items (Matches, Train, Config) were not clickable
- 🔄 **Active Maintenance** - Regular updates and bug fixes
- 📚 **Better Documentation** - Improved setup and troubleshooting guides

## Changes from Base (skrashevich/double-take)

### Fixed Issues

1. **Navigation Clickability** (v1.13.11-fixed)
   - Fixed CSS issue where navigation had `pointer-events: none` by default
   - Navigation is now always clickable, even if JavaScript timing issues occur
   - See `FORK_PLAN.md` for details

## Usage

### Docker

```bash
docker pull ghcr.io/markus-lassfolk/double-take:latest
# or
docker pull markuslassfolk/double-take:latest
```

### Docker Compose

Update your `docker-compose.yml`:

```yaml
services:
  double-take:
    image: ghcr.io/markus-lassfolk/double-take:latest
    # ... rest of config
```

## Building from Source

```bash
git clone https://github.com/markus-lassfolk/double-take.git
cd double-take
npm install
npm run build
docker build -t double-take:latest .
```

## Contributing

This fork is maintained for personal use, but contributions are welcome!

## Credits

- Original work by [jakowenko](https://github.com/jakowenko/double-take)
- Active fork by [skrashevich](https://github.com/skrashevich/double-take)
- Fixes and improvements by [markus-lassfolk](https://github.com/markus-lassfolk)

## License

Same as original - MIT License (see LICENSE file).
