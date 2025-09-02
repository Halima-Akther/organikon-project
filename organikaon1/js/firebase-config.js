// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDTqzTAk3wIW1ao6gQJdk7i10xgLaNDDvY",
    authDomain: "daffodilhubdiu.firebaseapp.com",
    projectId: "daffodilhubdiu",
    storageBucket: "daffodilhubdiu.firebasestorage.app",
    messagingSenderId: "1066700757254",
    appId: "1:1066700757254:web:da7e82e7a66ed62a002687"
};

// Initialize Firebase if it's not already initialized
if (typeof firebase === 'undefined') {
    // If Firebase SDKs are not loaded on this page, we don't initialize
    console.log('Firebase SDK not loaded on this page');
} else if (!firebase.apps.length) {
    // Initialize Firebase only if it hasn't been initialized yet
    firebase.initializeApp(firebaseConfig);
    console.log('Firebase initialized');
}

// Get Firestore database instance if Firestore is available
const db = firebase.firestore ? firebase.firestore() : null;

// Helper function to check if user is logged in
function isUserLoggedIn() {
    return new Promise((resolve) => {
        if (typeof firebase !== 'undefined' && firebase.auth) {
            firebase.auth().onAuthStateChanged((user) => {
                resolve(!!user);
            });
        } else {
            resolve(false);
        }
    });
}

// Helper function to get current user
function getCurrentUser() {
    return new Promise((resolve) => {
        if (typeof firebase !== 'undefined' && firebase.auth) {
            firebase.auth().onAuthStateChanged((user) => {
                resolve(user);
            });
        } else {
            resolve(null);
        }
    });
}

// Helper function to redirect unauthenticated users
async function redirectIfNotAuthenticated(redirectUrl = 'login.html') {
    const loggedIn = await isUserLoggedIn();
    if (!loggedIn) {
        window.location.href = redirectUrl;
    }
    return loggedIn;
}

// Helper function to redirect authenticated users
async function redirectIfAuthenticated(redirectUrl = 'dashboard.html') {
    const loggedIn = await isUserLoggedIn();
    if (loggedIn) {
        window.location.href = redirectUrl;
    }
    return !loggedIn;
}

// Logout function
function logoutUser() {
    return new Promise((resolve, reject) => {
        if (typeof firebase !== 'undefined' && firebase.auth) {
            firebase.auth().signOut()
                .then(() => {
                    // Clear any user data from localStorage
                    localStorage.removeItem('user_profile_image');
                    localStorage.removeItem('user_profile_data');
                    resolve(true);
                })
                .catch((error) => {
                    console.error('Logout error:', error);
                    reject(error);
                });
        } else {
            resolve(false);
        }
    });
}
