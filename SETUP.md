# Setup

The Firebase project is `bookingrbphotography`. Its database, rules and Google login are already on.

## Connect the admin

1. Open Firebase > Authentication > Settings > **Authorized domains** and add `rahulbanjara352-cpu.github.io`.
2. In `config.js` set `RB_ADMIN_ONLINE = true`.
3. Open the admin, type the owner code, press **Continue with Google** and choose `rahulbanjara352@gmail.com`. No other account can open it.

What this browser had saved before moves online the first time.

## Install the app

- **Computer:** open the admin link in Chrome or Edge, then click the install icon in the address bar.
- **Android:** open it in Chrome, tap the three dots, then **Install app**.
- **iPhone:** open it in Safari, tap Share, then **Add to Home Screen**.

## If something is wrong

- **"Danger: anyone can read your data":** paste `backend/firestore.rules` in Firebase > Firestore Database > Rules and publish at once.
- **A request is missing in the admin:** check WhatsApp. You can add it with **Add request**.
- Save a backup from **Settings** every month. Keep it on your computer, not on GitHub.
