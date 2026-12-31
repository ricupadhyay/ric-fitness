# RIC Fitness
Food, lifting and calorie tracker with form and posing videos. Each user signs in and their data is saved to the cloud.

## Put it online (GitHub Pages)
1. Create a public repository named `ric-fitness`.
2. Upload every file in this folder to the top level (Add file > Upload files).
3. Settings > Pages > Source: Deploy from a branch > main, / (root) > Save.
4. After a few minutes it is live at `https://YOUR-USERNAME.github.io/ric-fitness/`

## Switch on cloud saving (Firebase, free Spark plan)
1. Go to https://console.firebase.google.com and create a project (Analytics not needed).
2. Build > Authentication > Get started > enable **Email/Password**.
3. Build > Firestore Database > Create database > production mode.
4. In Firestore > Rules, paste this and Publish:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```
5. Project settings > Your apps > Web (</>) > register the app and copy the `firebaseConfig` object.
6. In `config.js`, replace `null` with that object and commit.
7. Authentication > Settings > Authorized domains > add `YOUR-USERNAME.github.io`.

As the project owner you can see users' stored data in the Firebase console, so tell your friends that.

## Install on a phone
- iPhone: open the link in Safari > Share > Add to Home Screen.
- Android: open the link in Chrome > menu > Install app / Add to Home screen.

Packaged food data: Open Food Facts (ODbL). Videos: their YouTube creators.
