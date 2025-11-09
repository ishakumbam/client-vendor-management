# Network Error Fix

## Issue
Frontend showing "Network Error" when trying to register.

## Fixes Applied

1. **Updated API URL to use Vite proxy** in development mode
   - Now uses `/api` which gets proxied to `http://localhost:5001`
   - This avoids CORS issues

2. **Improved error handling** for network errors
   - Shows clearer message: "Cannot connect to server. Please make sure the backend is running on port 5001."

3. **Enhanced CORS configuration** in backend
   - Now allows both `localhost:3000` and `127.0.0.1:3000`

## Next Steps

**Restart the frontend** to pick up the changes:

1. Stop the frontend (Ctrl+C in terminal)
2. Restart:
   ```bash
   cd frontend
   npm run dev
   ```

Or restart both:
```bash
# From root directory
npm run dev
```

## Verify

After restarting:
1. Open browser console (F12)
2. Try registering again
3. Check console for any errors
4. The error message should now be more specific

## If Still Failing

Check:
- Backend is running: `curl http://localhost:5001/health`
- Frontend can reach backend: Open browser console and check Network tab
- CORS headers: Check if `Access-Control-Allow-Origin` is present in response

