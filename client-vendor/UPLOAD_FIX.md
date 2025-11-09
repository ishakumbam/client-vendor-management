# Document Upload Fix

## Issue
Foreign key constraint violation when uploading documents - `onboardingId` was either missing or invalid.

## Fix Applied

1. **Made onboardingId required** - The database schema requires it, so we now validate it's provided
2. **Added validation** - Checks if onboardingId exists before creating document
3. **Better error messages** - Shows clear error if onboardingId is missing or invalid
4. **Frontend validation** - Added required field indicator and validation

## How to Upload Documents Now

### Step 1: Get an Onboarding ID

You need a valid onboarding ID. You can:

1. **Create an onboarding first** (if you have vendor management access)
2. **Get from existing onboardings** - Go to the Onboardings page and copy an ID
3. **Use test data** - If you have seed data, use those IDs

### Step 2: Upload Document

1. Go to **Upload Documents** page
2. **Enter Onboarding ID** (required - marked with red *)
3. Optionally enter Vendor ID
4. Select Document Type
5. Choose your file
6. Click Upload

## Getting Onboarding IDs

To see available onboarding IDs, you can:

1. Check the **Onboardings** page in the app
2. Or query the database:
   ```bash
   docker exec onboarding-postgres psql -U onboarding_user -d onboarding_db -c "SELECT id, \"vendorId\", status FROM onboardings;"
   ```

## Creating Test Data

If you need to create test onboardings, you can use the API or create them through the application interface.

## Error Messages

- **"Onboarding ID is required"** - You didn't enter an onboarding ID
- **"Invalid onboarding ID. Onboarding not found"** - The ID you entered doesn't exist
- **"Invalid vendor ID. Vendor not found"** - The vendor ID doesn't exist (if provided)

