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
window.RB_LOCK = "a001c443ff8c8b295404b639fbbc0054:e2e68f7c40c791d6814d76453df6bd62a51869ea240baa2795afad17ab1a64c6";
