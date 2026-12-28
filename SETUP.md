# Setup

Do this once. It needs a Google account. Firebase has a free plan, which does not ask for a card.

## 1. Turn on the website

1. In this repository open **Settings**, then **Pages**.
2. Under **Branch** choose `main` and `/ (root)`. Press **Save**.
3. Wait a few minutes, then open https://rahulbanjara352-cpu.github.io/Rahul-Banzara/

## 2. Make the database

1. Open https://console.firebase.google.com and press **Create a project**. Name it `rb-photography`. You can turn Analytics off.
2. Open **Authentication**, press **Get started**, choose **Email/Password**, turn it on and save.
3. In **Authentication > Users** press **Add user**. Use `rahulbanjara352@gmail.com` and a strong new password. This is your admin login.
4. Open **Firestore Database**, press **Create database**. Keep the name `(default)`, choose a location near you (Mumbai is `asia-south1`), and choose **production mode**.
5. Open the **Rules** tab. Delete what is there, paste everything from [backend/firestore.rules](backend/firestore.rules), and press **Publish**.

Do step 5 before you add any client. These rules are what keep your data private.

## 3. Connect it

1. In Firebase open **Project settings** (the gear). Under **Your apps** press the web icon `</>`, give it any name and register.
2. Firebase shows `apiKey`, `authDomain`, `projectId` and `appId`. Copy these four into [config.js](config.js) on GitHub (pencil icon) and press **Commit changes**.
3. After a few minutes open the admin link and log in.
4. Change prices or hours in the admin when you need to. The website updates by itself after you save.

## 4. Bring your old data

In your old `studio.html` press **Save backup**. In the new admin open **Settings > Open backup** and choose that file.

## 5. Install the app

- **Computer:** open the admin link in Chrome or Edge, then click the install icon in the address bar.
- **Android:** open it in Chrome, tap the three dots, then **Install app**.
- **iPhone:** open it in Safari, tap Share, then **Add to Home Screen**.

## If something is wrong

- **"Your saved data could not be opened":** the rules are not published, or you logged in with a different email from the one in the rules.
- **"Danger: anyone can read your data":** publish the rules (part 2, step 5) at once.
- **A new request does not show in the admin:** check the WhatsApp message. You can add it with **Add request**.
- Save a backup from **Settings** every month and keep it on your computer, not on GitHub.
