# Security Fixes Merged

## Critical XSS Fix (e11de9d)

**Date:** August 18, 2025  
**Source:** jakowenko/double-take  
**Status:** ✅ Merged

### Problem
The original code directly interpolated user-controlled HTTP headers into HTML without escaping:

```javascript
// VULNERABLE CODE (before fix)
window.ingressUrl = '${req.headers['x-ingress-path'] || ''}';
window.publicPath = '${UI?.PATH || ''}';
```

This allows XSS (Cross-Site Scripting) attacks if an attacker can control the `x-ingress-path` header.

### Fix
Uses `JSON.stringify()` to safely serialize values:

```javascript
// SECURE CODE (after fix)
const ingressUrlSafe = JSON.stringify(req.headers['x-ingress-path'] || '');
const publicPathSafe = JSON.stringify(UI?.PATH || '');
window.ingressUrl = ${ingressUrlSafe};
window.publicPath = ${publicPathSafe};
```

### Impact
- **Severity:** High
- **Attack Vector:** HTTP header injection
- **Affected:** All users of Double-Take
- **Fix Status:** ✅ Applied in our fork

## Other Changes Merged

### Version Locking (9ba932e)
- Locked package versions to prevent unexpected updates
- Improves build stability

### Release 1.13.2 (92521a0)
- Official release tag
- Includes XSS fix and version locking

### Additional Improvements
- Reduced JSON body limit from 50mb to 10mb (security hardening)
- Fixed NODE_ENV check logic
- Removed unused ipfilter code

## Verification

To verify the fix is applied:

```bash
cd double-take-fork
grep -A 5 "Safely serialize" api/src/app.js
```

Should show:
```javascript
// Safely serialize values to prevent XSS
const ingressUrlSafe = JSON.stringify(req.headers['x-ingress-path'] || '');
const publicPathSafe = JSON.stringify(UI?.PATH || '');
```

## References

- Original commit: https://github.com/jakowenko/double-take/commit/e11de9d
- Comparison: https://github.com/skrashevich/double-take/compare/main...jakowenko%3Adouble-take%3Amaster
