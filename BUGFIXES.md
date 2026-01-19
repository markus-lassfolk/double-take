# Bug Fixes and Improvements

This fork includes several critical bug fixes and improvements over the base skrashevich/double-take repository.

## Bug Fixes

### 1. CompreFace Error Handling
**File:** `api/src/util/detectors/compreface.js`

**Problem:** CompreFace "no face found" errors caused crashes or incorrect error messages.

**Fix:**
- Better error handling for axios response objects
- Gracefully handle "no face found" (code 28) errors by returning empty array
- Handle HTTP 400 status codes (typically "no face found")
- More informative error messages for actual failures

**Impact:** Prevents crashes when processing images without faces. More stable recognition pipeline.

### 2. Frigate Sub-Label Updates for Snapshots
**Files:** 
- `api/src/controllers/recognize.controller.js`
- `api/src/util/frigate.util.js`

**Problem:** When Double-Take processes snapshots directly (not from Frigate events), it couldn't update the sub_label in Frigate. This meant face recognition results weren't visible in Frigate UI.

**Fix:**
- Added `subLabelForSnapshot()` function that queries Frigate API for matching events
- Automatically finds the most recent person/face event for the camera
- Sends sub_label update to that event
- Works for both real-time Frigate events and snapshot-based processing

**Impact:** Face recognition results now appear in Frigate UI even when processing snapshots. Better integration with Frigate.

**Use Cases:**
- Manual snapshot upload via UI
- MQTT-triggered snapshot processing
- Batch processing of existing snapshots
- Double-Take UI snapshot recognition

### 3. MQTT Entity ID Generation
**File:** `api/src/util/mqtt.util.js`

**Problem:** Used deprecated `object_id` field for Home Assistant MQTT discovery, causing entity ID conflicts and warnings.

**Fix:**
- Changed `object_id` to `default_entity_id` in MQTT discovery messages
- Uses proper Home Assistant entity ID format: `device_tracker.double_take_<name>`
- Applies to both device_tracker and sensor entities

**Impact:** 
- Proper entity IDs in Home Assistant
- No more deprecation warnings
- Better compatibility with Home Assistant 2025.x+

### 4. File Upload Size Limit
**File:** `frontend/src/components/Header.vue`

**Problem:** 10MB file size limit was too small for high-resolution camera snapshots (1920x1080+).

**Fix:**
- Increased max file size from 10MB to 20MB
- Applies to both "Recognize" and "Train" uploads

**Impact:** Can now upload high-resolution images for training and recognition without compression.

## Documentation Added

- `BUGFIXES.md` - This file
- `README_FORK.md` - Fork information and usage
- `SECURITY_FIXES.md` - Security fixes applied from upstream
- `MERGED_COMMITS.md` - Upstream commits merged
- `PR_IMPLEMENTATION_PLAN.md` - PR review and merge strategy
- `PR_DECISION.md` - Decision log for PR contributions
- `PR_REVIEW.md` - PR review notes
- `SETUP_GITHUB.md` - GitHub setup instructions

## Testing

All fixes have been tested in production with:
- Frigate NVR with 15+ cameras
- CompreFace face recognition backend
- Home Assistant 2025.x integration
- High-resolution camera snapshots (1920x1080)

## Contributing Back

These fixes are candidates for upstream contribution:
- ✅ CompreFace error handling - Universal improvement
- ✅ Frigate snapshot sub_label - Adds missing functionality
- ✅ MQTT entity ID fix - Required for HA 2025.x compatibility
- ⚠️ File size increase - May want to make configurable

## Credits

- Base fork: [skrashevich/double-take](https://github.com/skrashevich/double-take)
- Original: [jakowenko/double-take](https://github.com/jakowenko/double-take)
- Bug fixes: [markus-lassfolk](https://github.com/markus-lassfolk)
