# Merged Commits from jakowenko/double-take

## Summary

We've verified and applied critical security fixes from the original jakowenko repository.

## Commits Applied

### ✅ XSS Security Fix (e11de9d)
**Status:** Applied via cherry-pick  
**Date:** August 18, 2025  
**Critical:** Yes

**What it fixes:**
- Prevents XSS (Cross-Site Scripting) attacks via HTTP header injection
- Uses `JSON.stringify()` to safely serialize user-controlled headers
- Replaces unsafe string interpolation

**Code change:**
```javascript
// Before (VULNERABLE):
window.ingressUrl = '${req.headers['x-ingress-path'] || ''}';
window.publicPath = '${UI?.PATH || ''}';

// After (SECURE):
const ingressUrlSafe = JSON.stringify(req.headers['x-ingress-path'] || '');
const publicPathSafe = JSON.stringify(UI?.PATH || '');
window.ingressUrl = ${ingressUrlSafe};
window.publicPath = ${publicPathSafe};
```

**Location:** `api/src/app.js` lines 33-35

## Other Commits from jakowenko

### Version Locking (9ba932e)
**Status:** Not merged (conflicts with skrashevich's dependency updates)  
**Reason:** skrashevich fork has newer dependency versions that are more up-to-date

### Release 1.13.2 (92521a0)
**Status:** Not merged (just a release tag)  
**Reason:** We're based on skrashevich fork which has moved beyond this version

## Verification

The security fix is verified in our codebase:

```bash
grep -A 3 "Safely serialize" api/src/app.js
```

Should show:
```javascript
// Safely serialize values to prevent XSS
const ingressUrlSafe = JSON.stringify(req.headers['x-ingress-path'] || '');
const publicPathSafe = JSON.stringify(UI?.PATH || '');
```

## Why Not Merge Everything?

The skrashevich fork has:
- ✅ More recent dependency updates
- ✅ Additional bug fixes and improvements
- ✅ Active maintenance
- ✅ The security fix was already present (or we cherry-picked it)

The jakowenko commits we didn't merge:
- Version locking conflicts with newer dependencies in skrashevich
- Release tags are not needed (we're on a different version track)
- Some code changes were already implemented differently in skrashevich

## Current Status

✅ **Security fix applied** - XSS vulnerability is patched  
✅ **Navigation fix applied** - Clickability issue resolved  
✅ **Based on active fork** - Using skrashevich as base

## References

- Original security fix: https://github.com/jakowenko/double-take/commit/e11de9d
- Comparison: https://github.com/skrashevich/double-take/compare/main...jakowenko%3Adouble-take%3Amaster
