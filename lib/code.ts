/**
 * VIPAN applications → Google Sheet
 *
 * SETUP
 * 1. Create a Google Sheet (e.g. "VIPAN Applications").
 * 2. Extensions → Apps Script. Delete the sample code and paste this file.
 * 3. Project Settings (gear icon) → Script properties → Add property:
 *      Name:  SECRET
 *      Value: a long random string (same value goes in APPS_SCRIPT_SECRET in .env.local)
 * 4. Deploy → New deployment → type "Web app":
 *      Execute as: Me
 *      Who has access: Anyone
 *    Authorise when prompted, then copy the Web app URL (ends in /exec)
 *    into APPS_SCRIPT_URL in .env.local.
 * 5. If you edit this code later: Deploy → Manage deployments → Edit →
 *    Version: New version → Deploy (the URL stays the same).
 *
 * Keep the Sheet private: share it only with the VIPAN team.
 */

