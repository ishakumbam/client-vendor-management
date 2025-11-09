# Frontend Registration Fix

## Issue
Registration was failing in the frontend even though the backend API works correctly.

## Fixes Applied

1. **Updated default API URL** in `frontend/src/lib/api.ts` from port 5000 to 5001
2. **Added better error logging** in Register component to see actual error messages
3. **Verified .env file** has correct API URL

## Next Steps

**Restart the frontend** to pick up the changes:

1. Stop the current frontend server (Ctrl+C in the terminal running it)
2. Restart it:
   ```bash
   cd frontend
   npm run dev
   ```

Or if using the root command:
```bash
npm run dev:frontend
```

## Test

After restarting, try registering again. The error message should now be more specific if there's still an issue.

## If Still Failing

Check the browser console (F12 → Console tab) for the actual error message. The updated code will now log the full error details.

