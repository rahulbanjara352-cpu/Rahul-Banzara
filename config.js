// Your Firebase project. SETUP.md shows where to copy these from.
// These values are not secret. Your data is protected by your login and by backend/firestore.rules.
// While apiKey is empty, the website still works through WhatsApp and the admin saves only in one browser.
window.RB_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: ""
};

// Lock on the admin until Firebase is connected. This is a scrambled check, not the code itself.
// After Firebase is connected, your email and password are used instead.
window.RB_LOCK = "260655c43d101872aec346b70a2a10b9:47fde7284e09611980b060be809128327d895058f28c36de5ee805fa18ea980b";
